import { ApiService } from '../services/api';

export interface BoundingBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface RawOcrWord {
  text: string;
  confidence: number;
  bbox: BoundingBox;
}

export interface StructuredLine {
  id: string;
  text: string;                  // Full line text with leading indentation spaces
  rawText: string;               // Line text without leading indentation spaces
  indentSpaces: number;          // Number of leading spaces for visual alignment
  translatedText?: string;       // Translated line text (with indentation)
  isListItem: boolean;           // Whether this line starts with a list marker (1), 2., -, etc.)
  listPrefix?: string;           // The list prefix itself (e.g. "1)", "2.", "•")
  isParagraphBreakBefore: boolean; // Whether a vertical paragraph gap precedes this line
  bbox: BoundingBox;             // Bounding box enclosing the line
  confidence: number;            // Average OCR confidence for the line
}

export interface StructuredOcrResult {
  lines: StructuredLine[];
  formattedOcrText: string;      // Multiline text formatted with indents and blank lines
}

// Regex to detect common numbered or bulleted list prefixes at the start of a line
const LIST_PREFIX_REGEX = /^(\(?\d+[\.\)]|[a-zA-Z][\.\)]|[•\-\*–—→\>])\s*/;

// Regex to detect embedded list markers accidentally collapsed into a single line
const EMBEDDED_LIST_SPLIT_REGEX = /(?<=[^\s])\s+((?:\d+[\.\)]|[a-zA-Z][\.\)]|[•\-\*–—→\>])\s+)/;

/**
 * Extracts raw words with bounding boxes from Tesseract.js Page output.
 * Inspects blocks -> paragraphs -> lines -> words or root words/lines arrays.
 */
function extractRawWords(ocrData: any): RawOcrWord[] {
  const extractedWords: RawOcrWord[] = [];

  if (!ocrData) return extractedWords;

  // Case 1: Root words array already populated
  if (Array.isArray(ocrData.words) && ocrData.words.length > 0) {
    for (const w of ocrData.words) {
      const clean = (w.text || '').trim();
      if (clean && w.bbox) {
        extractedWords.push({
          text: clean,
          confidence: typeof w.confidence === 'number' ? w.confidence : 80,
          bbox: {
            x0: w.bbox.x0 ?? 0,
            y0: w.bbox.y0 ?? 0,
            x1: w.bbox.x1 ?? 0,
            y1: w.bbox.y1 ?? 0,
          },
        });
      }
    }
    if (extractedWords.length > 0) return extractedWords;
  }

  // Case 2: Deep traversal from blocks -> paragraphs -> lines -> words
  if (Array.isArray(ocrData.blocks)) {
    for (const block of ocrData.blocks) {
      if (!block.paragraphs) continue;
      for (const para of block.paragraphs) {
        if (!para.lines) continue;
        for (const line of para.lines) {
          if (!line.words) continue;
          for (const w of line.words) {
            const clean = (w.text || '').trim();
            if (clean && w.bbox) {
              extractedWords.push({
                text: clean,
                confidence: typeof w.confidence === 'number' ? w.confidence : 80,
                bbox: {
                  x0: w.bbox.x0 ?? 0,
                  y0: w.bbox.y0 ?? 0,
                  x1: w.bbox.x1 ?? 0,
                  y1: w.bbox.y1 ?? 0,
                },
              });
            }
          }
        }
      }
    }
  }

  // Case 3: Root lines array
  if (extractedWords.length === 0 && Array.isArray(ocrData.lines)) {
    for (const line of ocrData.lines) {
      if (!line.words) continue;
      for (const w of line.words) {
        const clean = (w.text || '').trim();
        if (clean && w.bbox) {
          extractedWords.push({
            text: clean,
            confidence: typeof w.confidence === 'number' ? w.confidence : 80,
            bbox: {
              x0: w.bbox.x0 ?? 0,
              y0: w.bbox.y0 ?? 0,
              x1: w.bbox.x1 ?? 0,
              y1: w.bbox.y1 ?? 0,
            },
          });
        }
      }
    }
  }

  return extractedWords;
}

interface IntermediateLine {
  words: RawOcrWord[];
  bbox: BoundingBox;
  centerY: number;
}

/**
 * Reconstructs lines from OCR word bounding boxes.
 * Groups words whose vertical centers and spans align, accounting for handwriting,
 * font sizes, and slight tilt.
 */
function groupWordsIntoLines(words: RawOcrWord[]): IntermediateLine[] {
  if (words.length === 0) return [];

  // Calculate typical word height for clustering thresholds
  const heights = words.map(w => Math.max(1, w.bbox.y1 - w.bbox.y0)).sort((a, b) => a - b);
  const medianHeight = heights[Math.floor(heights.length / 2)] || 20;

  // Sort words vertically top to bottom (by y0 and centerY)
  const sortedWords = [...words].sort((a, b) => {
    const aCenterY = (a.bbox.y0 + a.bbox.y1) / 2;
    const bCenterY = (b.bbox.y0 + b.bbox.y1) / 2;
    if (Math.abs(aCenterY - bCenterY) > medianHeight * 0.45) {
      return aCenterY - bCenterY;
    }
    return a.bbox.x0 - b.bbox.x0;
  });

  const lines: IntermediateLine[] = [];

  for (const word of sortedWords) {
    const wordCenterY = (word.bbox.y0 + word.bbox.y1) / 2;
    const wordHeight = Math.max(1, word.bbox.y1 - word.bbox.y0);

    let matchedLine: IntermediateLine | null = null;
    let minDistance = Infinity;

    for (const line of lines) {
      const lineWordHeight = Math.max(1, line.bbox.y1 - line.bbox.y0);
      const avgH = (wordHeight + lineWordHeight) / 2;
      const verticalDiff = Math.abs(wordCenterY - line.centerY);

      // Check vertical overlap
      const overlap = Math.max(0, Math.min(word.bbox.y1, line.bbox.y1) - Math.max(word.bbox.y0, line.bbox.y0));
      const hasSignificantOverlap = overlap > 0.3 * Math.min(wordHeight, lineWordHeight);

      if (verticalDiff <= avgH * 0.55 || hasSignificantOverlap) {
        if (verticalDiff < minDistance) {
          minDistance = verticalDiff;
          matchedLine = line;
        }
      }
    }

    if (matchedLine) {
      matchedLine.words.push(word);
      matchedLine.bbox.x0 = Math.min(matchedLine.bbox.x0, word.bbox.x0);
      matchedLine.bbox.y0 = Math.min(matchedLine.bbox.y0, word.bbox.y0);
      matchedLine.bbox.x1 = Math.max(matchedLine.bbox.x1, word.bbox.x1);
      matchedLine.bbox.y1 = Math.max(matchedLine.bbox.y1, word.bbox.y1);
      matchedLine.centerY = (matchedLine.bbox.y0 + matchedLine.bbox.y1) / 2;
    } else {
      lines.push({
        words: [word],
        bbox: { ...word.bbox },
        centerY: wordCenterY,
      });
    }
  }

  // Sort words within each line from left to right
  for (const line of lines) {
    line.words.sort((a, b) => a.bbox.x0 - b.bbox.x0);
  }

  // Sort lines from top to bottom
  lines.sort((a, b) => a.bbox.y0 - b.bbox.y0);

  return lines;
}

/**
 * Splits lines if OCR accidentally concatenated two numbered/bulleted items into one line.
 * For example: "1) Large & complex programs 2) Poor project management" -> 2 lines.
 */
function splitEmbeddedListItems(lines: IntermediateLine[]): IntermediateLine[] {
  const result: IntermediateLine[] = [];

  for (const line of lines) {
    if (line.words.length <= 1) {
      result.push(line);
      continue;
    }

    const lineText = line.words.map(w => w.text).join(' ');
    const match = EMBEDDED_LIST_SPLIT_REGEX.exec(lineText);

    if (match && match.index > 0) {
      // Find the word index corresponding to the split
      let accumulatedLength = 0;
      let splitWordIndex = -1;

      for (let i = 0; i < line.words.length; i++) {
        const wordLen = line.words[i].text.length;
        if (accumulatedLength >= match.index) {
          splitWordIndex = i;
          break;
        }
        accumulatedLength += wordLen + 1; // +1 for space
      }

      if (splitWordIndex > 0 && splitWordIndex < line.words.length) {
        const words1 = line.words.slice(0, splitWordIndex);
        const words2 = line.words.slice(splitWordIndex);

        const bbox1: BoundingBox = {
          x0: Math.min(...words1.map(w => w.bbox.x0)),
          y0: Math.min(...words1.map(w => w.bbox.y0)),
          x1: Math.max(...words1.map(w => w.bbox.x1)),
          y1: Math.max(...words1.map(w => w.bbox.y1)),
        };
        const bbox2: BoundingBox = {
          x0: Math.min(...words2.map(w => w.bbox.x0)),
          y0: Math.min(...words2.map(w => w.bbox.y0)),
          x1: Math.max(...words2.map(w => w.bbox.x1)),
          y1: Math.max(...words2.map(w => w.bbox.y1)),
        };

        result.push({
          words: words1,
          bbox: bbox1,
          centerY: (bbox1.y0 + bbox1.y1) / 2,
        });
        result.push({
          words: words2,
          bbox: bbox2,
          centerY: (bbox2.y0 + bbox2.y1) / 2,
        });
        continue;
      }
    }

    result.push(line);
  }

  return result;
}

/**
 * Main reconstruction function:
 * 1. Extracts OCR words with bounding boxes.
 * 2. Groups them into discrete physical lines.
 * 3. Preserves reading order and sorts top-to-bottom.
 * 4. Detects list items (1), 2., •, -).
 * 5. Computes indentation spaces based on X offset from left margin.
 * 6. Detects vertical gaps between lines to insert blank lines for paragraphs.
 */
export function reconstructOcrLayout(ocrData: any): StructuredOcrResult {
  const rawWords = extractRawWords(ocrData);

  // Fallback: If no bounding box words found, fallback to line-splitting raw text
  if (rawWords.length === 0) {
    const rawText = (ocrData?.text || '').trim();
    if (!rawText) {
      return { lines: [], formattedOcrText: '' };
    }

    const rawLines = rawText.split(/\r?\n/).filter((l: string) => l.trim().length > 0);
    const structured: StructuredLine[] = rawLines.map((l: string, idx: number) => {
      const trimmed = l.trim();
      const listMatch = LIST_PREFIX_REGEX.exec(trimmed);
      return {
        id: `line-${idx}`,
        text: trimmed,
        rawText: trimmed,
        indentSpaces: 0,
        isListItem: !!listMatch,
        listPrefix: listMatch ? listMatch[1] : undefined,
        isParagraphBreakBefore: false,
        bbox: { x0: 0, y0: idx * 25, x1: 300, y1: (idx + 1) * 25 },
        confidence: 85,
      };
    });

    return {
      lines: structured,
      formattedOcrText: structured.map(s => s.text).join('\n'),
    };
  }

  // 1. Group words into lines using bounding box coordinates
  let intermediateLines = groupWordsIntoLines(rawWords);

  // 2. Split embedded list items if any
  intermediateLines = splitEmbeddedListItems(intermediateLines);

  if (intermediateLines.length === 0) {
    return { lines: [], formattedOcrText: '' };
  }

  // 3. Compute metrics for indentation and paragraph detection
  const lineHeights = intermediateLines.map(l => Math.max(1, l.bbox.y1 - l.bbox.y0));
  const avgHeight = lineHeights.reduce((a, b) => a + b, 0) / lineHeights.length;
  const minX0 = Math.min(...intermediateLines.map(l => l.bbox.x0));

  // Character width estimate for indentation calculations
  const charWidth = Math.max(8, avgHeight * 0.45);

  const structuredLines: StructuredLine[] = [];

  for (let i = 0; i < intermediateLines.length; i++) {
    const line = intermediateLines[i];
    const rawLineText = line.words.map(w => w.text).join(' ').trim();
    if (!rawLineText) continue;

    // Detect list prefix
    const listMatch = LIST_PREFIX_REGEX.exec(rawLineText);
    const isListItem = !!listMatch;
    const listPrefix = listMatch ? listMatch[1] : undefined;

    // Detect indentation relative to left margin
    const xOffset = line.bbox.x0 - minX0;
    let indentSpaces = 0;
    if (xOffset > charWidth * 1.8) {
      // Indented line (e.g. nested sub-item or continued sentence)
      const indentLevel = Math.min(3, Math.max(1, Math.round(xOffset / (charWidth * 3.5))));
      indentSpaces = indentLevel * 3; // 3 or 6 spaces
    }

    // Detect paragraph breaks (blank line)
    let isParagraphBreakBefore = false;
    if (i > 0) {
      const prevLine = intermediateLines[i - 1];
      const verticalGap = line.bbox.y0 - prevLine.bbox.y1;
      const centerGap = line.centerY - prevLine.centerY;

      // Vertical gap exceeding 1.25x line height or center distance > 2.2x indicates paragraph separation
      if (verticalGap > avgHeight * 1.25 || centerGap > avgHeight * 2.2) {
        isParagraphBreakBefore = true;
      }
    }

    const formattedLineText = ' '.repeat(indentSpaces) + rawLineText;
    const avgConfidence = line.words.reduce((sum, w) => sum + w.confidence, 0) / line.words.length;

    structuredLines.push({
      id: `line-${i}-${line.bbox.y0}`,
      text: formattedLineText,
      rawText: rawLineText,
      indentSpaces,
      isListItem,
      listPrefix,
      isParagraphBreakBefore,
      bbox: line.bbox,
      confidence: Math.round(avgConfidence),
    });
  }

  // Build formatted text string with proper newlines and paragraph blank lines
  const formattedParts: string[] = [];
  for (let i = 0; i < structuredLines.length; i++) {
    const line = structuredLines[i];
    if (line.isParagraphBreakBefore && i > 0) {
      formattedParts.push(''); // Inserts blank line (\n\n)
    }
    formattedParts.push(line.text);
  }

  const formattedOcrText = formattedParts.join('\n');

  return {
    lines: structuredLines,
    formattedOcrText,
  };
}

/**
 * Translates each structured line separately while preserving:
 * - exact line order
 * - line-to-line mapping
 * - indentation spaces
 * - numbered/bulleted prefixes (1), 2., •)
 * - paragraph breaks and blank lines
 */
export async function translateStructuredLines(
  lines: StructuredLine[],
  sourceLang: string,
  targetLang: string
): Promise<{
  translatedLines: StructuredLine[];
  formattedTranslatedText: string;
  detectedSourceLang: string;
}> {
  if (!lines || lines.length === 0) {
    return {
      translatedLines: [],
      formattedTranslatedText: '',
      detectedSourceLang: sourceLang === 'auto' ? 'en' : sourceLang,
    };
  }

  let resolvedSource = sourceLang === 'auto' ? 'auto' : sourceLang;

  // Translate all lines concurrently to preserve high performance
  const translatedPromises = lines.map(async (line) => {
    const trimmed = line.rawText.trim();
    if (!trimmed) {
      return {
        ...line,
        translatedText: '',
      };
    }

    // If it's a list item, preserve the list prefix (e.g. "1)", "2.", "•") without translation mangling
    let prefixToKeep = '';
    let textToTranslate = trimmed;

    if (line.isListItem && line.listPrefix) {
      prefixToKeep = line.listPrefix;
      // Strip prefix from text to translate
      textToTranslate = trimmed.slice(prefixToKeep.length).trim();
    }

    if (!textToTranslate) {
      return {
        ...line,
        translatedText: ' '.repeat(line.indentSpaces) + prefixToKeep,
      };
    }

    try {
      const res = await ApiService.translate(textToTranslate, resolvedSource, targetLang);
      if (res && res.sourceLang && resolvedSource === 'auto') {
        resolvedSource = res.sourceLang;
      }

      const translatedContent = (res?.translatedText || textToTranslate).trim();
      const combined = prefixToKeep ? `${prefixToKeep} ${translatedContent}` : translatedContent;
      const formattedWithIndent = ' '.repeat(line.indentSpaces) + combined;

      return {
        ...line,
        translatedText: formattedWithIndent,
      };
    } catch {
      // Graceful fallback to original line if individual line translation fails
      const fallbackCombined = prefixToKeep ? `${prefixToKeep} ${textToTranslate}` : textToTranslate;
      return {
        ...line,
        translatedText: ' '.repeat(line.indentSpaces) + fallbackCombined,
      };
    }
  });

  const updatedLines = await Promise.all(translatedPromises);

  // Build formatted translated multiline string matching the exact OCR layout
  const formattedParts: string[] = [];
  for (let i = 0; i < updatedLines.length; i++) {
    const line = updatedLines[i];
    if (line.isParagraphBreakBefore && i > 0) {
      formattedParts.push(''); // Preserves paragraph blank line
    }
    formattedParts.push(line.translatedText || '');
  }

  const formattedTranslatedText = formattedParts.join('\n');

  return {
    translatedLines: updatedLines,
    formattedTranslatedText,
    detectedSourceLang: resolvedSource === 'auto' ? 'en' : resolvedSource,
  };
}

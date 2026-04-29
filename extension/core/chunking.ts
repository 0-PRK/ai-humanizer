/**
 * Chunking Logic for Handling Large Text (up to 10k words)
 */

/**
 * Splits a large text into smaller chunks with overlap to maintain context.
 */
function splitIntoChunks(text: string, options: any = {}) {
  const { maxWords = 1000, overlapWords = 200 } = options
  
  // Ensure we always advance to avoid infinite loops
  const effectiveMaxWords = Math.max(1, maxWords)
  const effectiveOverlap = Math.min(overlapWords, effectiveMaxWords - 1)
  
  const words = text.trim().split(/\s+/)
  
  if (words.length <= effectiveMaxWords) {
    return [text]
  }

  const chunks: string[] = []
  let startIndex = 0

  while (startIndex < words.length) {
    const endIndex = Math.min(startIndex + effectiveMaxWords, words.length)
    const chunkWords = words.slice(startIndex, endIndex)
    chunks.push(chunkWords.join(" "))

    if (endIndex === words.length) {
      break
    }
    
    startIndex = endIndex - effectiveOverlap
    
    // Safety check to ensure progress
    if (startIndex <= (endIndex - effectiveMaxWords)) {
        startIndex = endIndex // Fallback: just move to the end of current chunk
    }
  }

  return chunks
}

/**
 * Reconstructs the text from chunks.
 */
function mergeChunks(chunks: string[], overlapWords: number = 200) {
  if (chunks.length === 0) return ""
  if (chunks.length === 1) return chunks[0]

  let result = chunks[0]
  
  for (let i = 1; i < chunks.length; i++) {
    const currentChunk = chunks[i]
    const currentWords = currentChunk.split(/\s+/)
    const nonOverlapping = currentWords.slice(overlapWords).join(" ")
    result += " " + nonOverlapping
  }

  return result.trim()
}

module.exports = {
  splitIntoChunks,
  mergeChunks
}
export {}

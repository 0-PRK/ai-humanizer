const { splitIntoChunks, mergeChunks } = require("../core/chunking")

describe("Chunking Logic", () => {
  const sampleText = "The quick brown fox jumps over the lazy dog. ".repeat(100) // ~900 words
  
  test("should split text into chunks based on word count", () => {
    const chunks = splitIntoChunks(sampleText, { maxWords: 100, overlapWords: 20 })
    expect(chunks.length).toBeGreaterThan(1)
    
    // Check if chunks have correct approximate word counts
    const firstChunkWords = chunks[0].split(/\s+/).length
    expect(firstChunkWords).toBeLessThanOrEqual(100)
  })

  test("should handle text smaller than maxWords", () => {
    const shortText = "Small amount of text."
    const chunks = splitIntoChunks(shortText, { maxWords: 100 })
    expect(chunks).toEqual([shortText])
  })

  test("should merge chunks correctly handling overlap", () => {
    const text = "word1 word2 word3 word4 word5 word6 word7 word8 word9 word10"
    const chunks = splitIntoChunks(text, { maxWords: 5, overlapWords: 2 })
    const merged = mergeChunks(chunks, 2)
    expect(merged).toContain("word1")
    expect(merged).toContain("word10")
    expect(merged.split(/\s+/).length).toBe(10)
  })

  test("should not infinite loop when overlapWords >= maxWords", () => {
    const text = "word1 word2 word3"
    const chunks = splitIntoChunks(text, { maxWords: 1, overlapWords: 1 })
    expect(chunks.length).toBe(3)
    expect(chunks).toEqual(["word1", "word2", "word3"])
  })
})
export {}

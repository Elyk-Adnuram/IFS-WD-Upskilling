// =========================================================================
// 1. Vector Database Seed Registry
// =========================================================================
// Pre-calculated four-dimensional semantic profiles representing different domains
const vectorStore = [
  { id: 201, title: "Introduction to Python Scripts", vector: [0.91, 0.08, 0.12, 0.02] },
  { id: 202, title: "Advanced Oil Painting Mediums", vector: [0.05, 0.94, 0.03, 0.11] },
  { id: 203, title: "Financial Investment Strategies", vector: [0.14, 0.02, 0.88, 0.25] },
  { id: 204, title: "Organic Chemistry Lab Basics",   vector: [0.03, 0.11, 0.18, 0.92] }
];

// =========================================================================
// 2. Vector Math Algorithm Utilities
// =========================================================================

/**
 * Calculates the dot product of two arrays of numbers.
 * The dot product is the sum of the products of corresponding entries.
 */
const calculateDotProduct = (vectorA, vectorB) => {
  return vectorA.reduce((sum, value, index) => sum + (value * vectorB[index]), 0);
};

/**
 * Calculates the geometric magnitude (length) of a single vector.
 * Computed as the square root of the sum of squared coordinates.
 */
const calculateMagnitude = (vector) => {
  return Math.sqrt(vector.reduce((sum, value) => sum + (value * value), 0));
};

/**
 * Computes the Cosine Similarity between two vectors.
 * Formula: DotProduct(A, B) / (Magnitude(A) * Magnitude(B))
 */
const getCosineSimilarity = (vectorA, vectorB) => {
  const dotProduct = calculateDotProduct(vectorA, vectorB);
  const magnitudeA = calculateMagnitude(vectorA);
  const magnitudeB = calculateMagnitude(vectorB);
  
  // Safeguard calculation loop against division-by-zero runtime exceptions
  if (magnitudeA === 0 || magnitudeB === 0) return 0;
  
  return dotProduct / (magnitudeA * magnitudeB);
};

// =========================================================================
// 3. Search Target Query Logic Execution
// =========================================================================

// Define the precise query parameters assigned by the testing protocol
const targetQueries = [
  { label: "Query Profile A (Tech Bias Search)", coordinates: [0.85, 0.12, 0.05, 0.09] },
  { label: "Query Profile B (Art Bias Search)",  coordinates: [0.02, 0.89, 0.15, 0.04] },
  { label: "Query Profile C (Finance Bias Search)", coordinates: [0.22, 0.07, 0.81, 0.31] }
];

console.log("=======================================================================");
console.log("STARTING SEMANTIC DATABASE SIMILARITY EVALUATION PROCESS");
console.log("=======================================================================\n");

// Iterate dynamically through each individual target search parameter profile
targetQueries.forEach((currentQuery) => {
  console.log(`Executing Vector Matcher for: ${currentQuery.label}`);
  console.log(`Coordinates: [${currentQuery.coordinates.join(", ")}]`);
  console.log("-----------------------------------------------------------------------");

  // Step A: Trace accuracy metrics across all records inside the collection storage
  const scoredRecords = vectorStore.map((record) => {
    const score = getCosineSimilarity(currentQuery.coordinates, record.vector);
    return {
      id: record.id,
      title: record.title,
      accuracy: score
    };
  });

  // Step B: Sort data elements deterministically to map the top matches
  scoredRecords.sort((a, b) => b.accuracy - a.accuracy);

  // Step C: Print the breakdown scores cleanly to the output console window
  scoredRecords.forEach((item) => {
    const accuracyPercentage = (item.accuracy * 100).toFixed(2);
    console.log(`  [ID: ${item.id}] ${item.title.padEnd(34)} -> Match: ${accuracyPercentage}%`);
  });

  // Step D: Isolate and emphasize the optimal nearest neighbor match
  const topMatch = scoredRecords[0];
  console.log(`\n RECOMMENDED MATCH: "${topMatch.title}" (${(topMatch.accuracy * 100).toFixed(1)}% match similarity)`);
  console.log("=======================================================================\n");
});
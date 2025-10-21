"use strict";

// Placeholder search; replace with Elastic + Vertex AI hybrid search implementation

exports.keyword = async (req, res, next) => {
  try {
    const { q } = req.query;
    res.json({ query: q, type: "keyword", results: [] });
  } catch (e) {
    next(e);
  }
};

exports.semantic = async (req, res, next) => {
  try {
    const { q } = req.query;
    res.json({ query: q, type: "semantic", results: [], note: "Integrate Vertex AI embeddings + Elastic" });
  } catch (e) {
    next(e);
  }
};

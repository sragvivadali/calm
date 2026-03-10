-- Enable pgvector for embedding storage (e.g. messages.embedding_vector)
create extension if not exists vector with schema extensions;

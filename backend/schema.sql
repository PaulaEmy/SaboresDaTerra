CREATE DATABASE IF NOT EXISTS sabores_da_terra
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sabores_da_terra;

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pending_registrations (
  email VARCHAR(254) NOT NULL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS recipes (
  id CHAR(36) NOT NULL PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  original_recipe_id CHAR(36) NULL,
  title VARCHAR(140) NOT NULL,
  description TEXT NOT NULL,
  prep_time_minutes SMALLINT UNSIGNED NOT NULL,
  servings TINYINT UNSIGNED NOT NULL,
  difficulty ENUM('Fácil', 'Médio', 'Difícil') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipes_original FOREIGN KEY (original_recipe_id) REFERENCES recipes(id) ON DELETE SET NULL,
  INDEX idx_recipes_user_created (user_id, created_at)
);

CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  name VARCHAR(160) NOT NULL,
  quantity VARCHAR(80) NOT NULL DEFAULT '',
  substitute_name VARCHAR(160) NULL,
  substitute_quantity VARCHAR(80) NULL,
  position SMALLINT UNSIGNED NOT NULL,
  CONSTRAINT fk_recipe_ingredients_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_recipe_ingredients_position (recipe_id, position)
);

CREATE TABLE IF NOT EXISTS recipe_tags (
  recipe_id CHAR(36) NOT NULL,
  tag VARCHAR(40) NOT NULL,
  PRIMARY KEY (recipe_id, tag),
  CONSTRAINT fk_recipe_tags_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_recipe_tags_tag (tag)
);

CREATE TABLE IF NOT EXISTS recipe_steps (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  instruction TEXT NOT NULL,
  position SMALLINT UNSIGNED NOT NULL,
  CONSTRAINT fk_recipe_steps_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_recipe_steps_position (recipe_id, position)
);

CREATE TABLE IF NOT EXISTS recipe_media (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  media_type ENUM('image', 'audio', 'video') NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipe_media_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  INDEX idx_recipe_media_recipe (recipe_id)
);

CREATE TABLE IF NOT EXISTS recipe_comments (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  body VARCHAR(1000) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipe_comments_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_comments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipe_comments_created (recipe_id, created_at)
);

CREATE TABLE IF NOT EXISTS recipe_reports (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  reporter_id CHAR(36) NOT NULL,
  comment_id CHAR(36) NULL,
  target_type ENUM('recipe', 'comment') NOT NULL,
  reason VARCHAR(80) NOT NULL,
  details VARCHAR(1000) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipe_reports_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_reports_user FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_reports_comment FOREIGN KEY (comment_id) REFERENCES recipe_comments(id) ON DELETE CASCADE,
  INDEX idx_recipe_reports_created (created_at)
);

CREATE TABLE IF NOT EXISTS recipe_ratings (
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  rating TINYINT UNSIGNED NOT NULL,
  review_comment VARCHAR(1000) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, user_id),
  CONSTRAINT fk_recipe_ratings_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_ratings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS saved_recipes (
  user_id CHAR(36) NOT NULL,
  recipe_id CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, recipe_id),
  CONSTRAINT fk_saved_recipes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_saved_recipes_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recipe_lists (
  id CHAR(36) NOT NULL PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  name VARCHAR(80) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_recipe_lists_user_name (user_id, name),
  CONSTRAINT fk_recipe_lists_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recipe_list_items (
  list_id CHAR(36) NOT NULL,
  recipe_id CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (list_id, recipe_id),
  CONSTRAINT fk_recipe_list_items_list FOREIGN KEY (list_id) REFERENCES recipe_lists(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_list_items_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS shopping_list_items (
  id CHAR(36) NOT NULL PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  name VARCHAR(160) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_shopping_list_items_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_shopping_list_user_created (user_id, created_at)
);

CREATE TABLE IF NOT EXISTS user_hidden_ingredients (
  user_id CHAR(36) NOT NULL,
  ingredient VARCHAR(160) NOT NULL,
  PRIMARY KEY (user_id, ingredient),
  CONSTRAINT fk_user_hidden_ingredients_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_preferred_tags (
  user_id CHAR(36) NOT NULL,
  tag VARCHAR(40) NOT NULL,
  PRIMARY KEY (user_id, tag),
  CONSTRAINT fk_user_preferred_tags_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recipe_test_results (
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  tested_at DATE NOT NULL,
  satisfied BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, user_id),
  CONSTRAINT fk_recipe_test_results_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_test_results_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipe_test_results_user (user_id, tested_at)
);

CREATE TABLE IF NOT EXISTS recipe_test_photos (
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, user_id),
  CONSTRAINT fk_recipe_test_photos_test FOREIGN KEY (recipe_id, user_id)
    REFERENCES recipe_test_results(recipe_id, user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_preferred_regions (
  user_id CHAR(36) NOT NULL PRIMARY KEY,
  region ENUM('Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul') NOT NULL,
  CONSTRAINT fk_user_preferred_regions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recipe_wishlist (
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, user_id),
  CONSTRAINT fk_recipe_wishlist_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_wishlist_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipe_wishlist_user (user_id, created_at)
);

CREATE TABLE IF NOT EXISTS recipe_private_notes (
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  note VARCHAR(2000) NOT NULL DEFAULT '',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (recipe_id, user_id),
  CONSTRAINT fk_recipe_private_notes_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_private_notes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recipe_activity (
  id CHAR(36) NOT NULL PRIMARY KEY,
  recipe_id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  action ENUM('view', 'edit', 'clone') NOT NULL,
  occurred_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_recipe_activity_recipe FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  CONSTRAINT fk_recipe_activity_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipe_activity_user_time (user_id, occurred_at),
  INDEX idx_recipe_activity_recipe_action (recipe_id, action)
);

SET @has_original_recipe_id = (
  SELECT COUNT(*) FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = 'sabores_da_terra'
    AND TABLE_NAME = 'recipes'
    AND COLUMN_NAME = 'original_recipe_id'
);
SET @add_original_recipe_id_sql = IF(
  @has_original_recipe_id = 0,
  'ALTER TABLE recipes ADD COLUMN original_recipe_id CHAR(36) NULL AFTER user_id',
  'SELECT 1'
);
PREPARE add_original_recipe_id_statement FROM @add_original_recipe_id_sql;
EXECUTE add_original_recipe_id_statement;
DEALLOCATE PREPARE add_original_recipe_id_statement;
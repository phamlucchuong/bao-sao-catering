-- Create "dish_categories" table
CREATE TABLE "public"."dish_categories" (
  "id" bigserial NOT NULL,
  "name" character varying(100) NOT NULL,
  "description" text NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "dish_categories_name_key" UNIQUE ("name")
);
-- Create "dishes" table
CREATE TABLE "public"."dishes" (
  "id" bigserial NOT NULL,
  "name" character varying(255) NOT NULL,
  "code" character varying(50) NOT NULL,
  "category_id" bigint NULL,
  "description" text NULL,
  "image_url" text NULL,
  "cost" numeric(15,2) NULL DEFAULT 0,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "dishes_code_key" UNIQUE ("code"),
  CONSTRAINT "dishes_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."dish_categories" ("id") ON UPDATE NO ACTION ON DELETE SET NULL
);
-- Create "meal_structures" table
CREATE TABLE "public"."meal_structures" (
  "id" bigserial NOT NULL,
  "name" character varying(255) NOT NULL,
  "description" text NULL,
  "price" numeric(15,2) NOT NULL,
  "cost_percentage" numeric(5,2) NOT NULL,
  "target_cost" numeric(15,2) NULL GENERATED ALWAYS AS ((price * cost_percentage) / (100)::numeric) STORED,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id")
);
-- Create "meal_structure_items" table
CREATE TABLE "public"."meal_structure_items" (
  "id" bigserial NOT NULL,
  "meal_structure_id" bigint NOT NULL,
  "category_id" bigint NOT NULL,
  "quantity" integer NOT NULL DEFAULT 1,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  CONSTRAINT "meal_structure_items_meal_structure_id_category_id_key" UNIQUE ("meal_structure_id", "category_id"),
  CONSTRAINT "meal_structure_items_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."dish_categories" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "meal_structure_items_meal_structure_id_fkey" FOREIGN KEY ("meal_structure_id") REFERENCES "public"."meal_structures" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create "users" table
CREATE TABLE "public"."users" (
  "id" bigserial NOT NULL,
  "email" character varying(255) NOT NULL,
  "username" character varying(100) NOT NULL,
  "password_hash" character varying(255) NOT NULL,
  "full_name" character varying(255) NULL,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "users_email_key" UNIQUE ("email"),
  CONSTRAINT "users_username_key" UNIQUE ("username")
);
-- Create index "idx_users_email" to table: "users"
CREATE INDEX "idx_users_email" ON "public"."users" ("email") WHERE (deleted_at IS NULL);
-- Create index "idx_users_username" to table: "users"
CREATE INDEX "idx_users_username" ON "public"."users" ("username") WHERE (deleted_at IS NULL);
-- Create "kitchens" table
CREATE TABLE "public"."kitchens" (
  "id" bigserial NOT NULL,
  "name" character varying(255) NOT NULL,
  "code" character varying(50) NOT NULL,
  "description" text NULL,
  "address" text NULL,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "kitchens_code_key" UNIQUE ("code")
);
-- Create "shifts" table
CREATE TABLE "public"."shifts" (
  "id" bigserial NOT NULL,
  "kitchen_id" bigint NOT NULL,
  "name" character varying(100) NOT NULL,
  "code" character varying(50) NOT NULL,
  "start_time" time NOT NULL,
  "end_time" time NOT NULL,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "shifts_kitchen_id_code_key" UNIQUE ("kitchen_id", "code"),
  CONSTRAINT "shifts_kitchen_id_fkey" FOREIGN KEY ("kitchen_id") REFERENCES "public"."kitchens" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_shifts_kitchen_id" to table: "shifts"
CREATE INDEX "idx_shifts_kitchen_id" ON "public"."shifts" ("kitchen_id");
-- Create "stations" table
CREATE TABLE "public"."stations" (
  "id" bigserial NOT NULL,
  "kitchen_id" bigint NOT NULL,
  "name" character varying(255) NOT NULL,
  "code" character varying(50) NOT NULL,
  "cuisine_style" character varying(100) NULL,
  "description" text NULL,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "stations_kitchen_id_code_key" UNIQUE ("kitchen_id", "code"),
  CONSTRAINT "stations_kitchen_id_fkey" FOREIGN KEY ("kitchen_id") REFERENCES "public"."kitchens" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_stations_kitchen_id" to table: "stations"
CREATE INDEX "idx_stations_kitchen_id" ON "public"."stations" ("kitchen_id");
-- Create "menu_plans" table
CREATE TABLE "public"."menu_plans" (
  "id" bigserial NOT NULL,
  "kitchen_id" bigint NOT NULL,
  "station_id" bigint NOT NULL,
  "shift_id" bigint NOT NULL,
  "week_start_date" date NOT NULL,
  "week_end_date" date NOT NULL,
  "meal_structure_id" bigint NOT NULL,
  "status" character varying(50) NULL DEFAULT 'draft',
  "created_by" bigint NOT NULL,
  "approved_by" bigint NULL,
  "approved_at" timestamptz NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "menu_plans_approved_by_fkey" FOREIGN KEY ("approved_by") REFERENCES "public"."users" ("id") ON UPDATE NO ACTION ON DELETE RESTRICT,
  CONSTRAINT "menu_plans_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "public"."users" ("id") ON UPDATE NO ACTION ON DELETE RESTRICT,
  CONSTRAINT "menu_plans_kitchen_id_fkey" FOREIGN KEY ("kitchen_id") REFERENCES "public"."kitchens" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "menu_plans_meal_structure_id_fkey" FOREIGN KEY ("meal_structure_id") REFERENCES "public"."meal_structures" ("id") ON UPDATE NO ACTION ON DELETE RESTRICT,
  CONSTRAINT "menu_plans_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "public"."shifts" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "menu_plans_station_id_fkey" FOREIGN KEY ("station_id") REFERENCES "public"."stations" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "menu_plans_status_check" CHECK ((status)::text = ANY ((ARRAY['draft'::character varying, 'pending'::character varying, 'approved'::character varying, 'rejected'::character varying])::text[]))
);
-- Create index "idx_menu_plans_kitchen_id" to table: "menu_plans"
CREATE INDEX "idx_menu_plans_kitchen_id" ON "public"."menu_plans" ("kitchen_id");
-- Create index "idx_menu_plans_status" to table: "menu_plans"
CREATE INDEX "idx_menu_plans_status" ON "public"."menu_plans" ("status");
-- Create "menu_items" table
CREATE TABLE "public"."menu_items" (
  "id" bigserial NOT NULL,
  "menu_plan_id" bigint NOT NULL,
  "dish_id" bigint NOT NULL,
  "menu_date" date NOT NULL,
  "meal_order" integer NOT NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  CONSTRAINT "menu_items_menu_plan_id_menu_date_meal_order_key" UNIQUE ("menu_plan_id", "menu_date", "meal_order"),
  CONSTRAINT "menu_items_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes" ("id") ON UPDATE NO ACTION ON DELETE RESTRICT,
  CONSTRAINT "menu_items_menu_plan_id_fkey" FOREIGN KEY ("menu_plan_id") REFERENCES "public"."menu_plans" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_menu_items_menu_date" to table: "menu_items"
CREATE INDEX "idx_menu_items_menu_date" ON "public"."menu_items" ("menu_date");
-- Create index "idx_menu_items_menu_plan_id" to table: "menu_items"
CREATE INDEX "idx_menu_items_menu_plan_id" ON "public"."menu_items" ("menu_plan_id");
-- Create "ingredients" table
CREATE TABLE "public"."ingredients" (
  "id" bigserial NOT NULL,
  "name" character varying(255) NOT NULL,
  "code" character varying(50) NOT NULL,
  "unit" character varying(50) NOT NULL,
  "unit_price" numeric(15,2) NOT NULL DEFAULT 0,
  "category" character varying(100) NULL,
  "description" text NULL,
  "is_active" boolean NULL DEFAULT true,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "ingredients_code_key" UNIQUE ("code")
);
-- Create "recipes" table
CREATE TABLE "public"."recipes" (
  "id" bigserial NOT NULL,
  "dish_id" bigint NOT NULL,
  "ingredient_id" bigint NOT NULL,
  "quantity" numeric(10,3) NOT NULL,
  "unit" character varying(50) NOT NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("id"),
  CONSTRAINT "recipes_dish_id_ingredient_id_key" UNIQUE ("dish_id", "ingredient_id"),
  CONSTRAINT "recipes_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "recipes_ingredient_id_fkey" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_recipes_dish_id" to table: "recipes"
CREATE INDEX "idx_recipes_dish_id" ON "public"."recipes" ("dish_id");
-- Create index "idx_recipes_ingredient_id" to table: "recipes"
CREATE INDEX "idx_recipes_ingredient_id" ON "public"."recipes" ("ingredient_id");
-- Create "permissions" table
CREATE TABLE "public"."permissions" (
  "id" bigserial NOT NULL,
  "resource" character varying(100) NOT NULL,
  "action" character varying(50) NOT NULL,
  "description" text NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "permissions_resource_action_key" UNIQUE ("resource", "action")
);
-- Create "roles" table
CREATE TABLE "public"."roles" (
  "id" bigserial NOT NULL,
  "name" character varying(100) NOT NULL,
  "description" text NULL,
  "created_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" timestamptz NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "roles_name_key" UNIQUE ("name")
);
-- Create "role_permissions" table
CREATE TABLE "public"."role_permissions" (
  "role_id" bigint NOT NULL,
  "permission_id" bigint NOT NULL,
  "assigned_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("role_id", "permission_id"),
  CONSTRAINT "role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "public"."permissions" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "public"."roles" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_role_permissions_permission_id" to table: "role_permissions"
CREATE INDEX "idx_role_permissions_permission_id" ON "public"."role_permissions" ("permission_id");
-- Create index "idx_role_permissions_role_id" to table: "role_permissions"
CREATE INDEX "idx_role_permissions_role_id" ON "public"."role_permissions" ("role_id");
-- Create "user_kitchens" table
CREATE TABLE "public"."user_kitchens" (
  "user_id" bigint NOT NULL,
  "kitchen_id" bigint NOT NULL,
  "assigned_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("user_id", "kitchen_id"),
  CONSTRAINT "user_kitchens_kitchen_id_fkey" FOREIGN KEY ("kitchen_id") REFERENCES "public"."kitchens" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "user_kitchens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_user_kitchens_kitchen_id" to table: "user_kitchens"
CREATE INDEX "idx_user_kitchens_kitchen_id" ON "public"."user_kitchens" ("kitchen_id");
-- Create index "idx_user_kitchens_user_id" to table: "user_kitchens"
CREATE INDEX "idx_user_kitchens_user_id" ON "public"."user_kitchens" ("user_id");
-- Create "user_roles" table
CREATE TABLE "public"."user_roles" (
  "user_id" bigint NOT NULL,
  "role_id" bigint NOT NULL,
  "assigned_at" timestamptz NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("user_id", "role_id"),
  CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "public"."roles" ("id") ON UPDATE NO ACTION ON DELETE CASCADE,
  CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."users" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
);
-- Create index "idx_user_roles_role_id" to table: "user_roles"
CREATE INDEX "idx_user_roles_role_id" ON "public"."user_roles" ("role_id");
-- Create index "idx_user_roles_user_id" to table: "user_roles"
CREATE INDEX "idx_user_roles_user_id" ON "public"."user_roles" ("user_id");

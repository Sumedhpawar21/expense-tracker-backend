-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "category_title" VARCHAR(45) NOT NULL,
    "category_description" TEXT NOT NULL,
    "category_color" VARCHAR(45) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

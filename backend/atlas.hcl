env "local" {
  src = "file://db/schema.sql"
  url = "postgres://postgres:root@localhost:5432/basao_catering?sslmode=disable"
  dev = "docker://postgres/18/dev"
  migration {
    dir = "file://db/migrations"
  }
}

env "docker" {
  url = getenv("ATLAS_DB_URL")
  dev = "docker://postgres/18/dev"
  migration {
    dir = "file://db/migrations"
  }
}

CREATE TABLE users (
      id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        full_name     TEXT NOT NULL,
          email         TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
              created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
              );

              CREATE TABLE accounts (
                id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                  user_id    UUID NOT NULL UNIQUE REFERENCES users(id),
                    balance    BIGINT NOT NULL DEFAULT 0 CHECK (balance >= 0), -- kobo
                      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
                      );

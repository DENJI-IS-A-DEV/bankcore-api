CREATE TABLE transactions (
      id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        account_id UUID NOT NULL REFERENCES accounts(id),
          type       TEXT NOT NULL CHECK (type IN ('deposit', 'transfer_in', 'transfer_out')),
            amount     BIGINT NOT NULL CHECK (amount > 0), -- kobo
              created_at TIMESTAMPTZ NOT NULL DEFAULT now()
              );

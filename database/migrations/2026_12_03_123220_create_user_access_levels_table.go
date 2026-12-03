package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createUserAccessLevelsTable(ctx context.Context) error {
	return schema.Create(ctx, "user_access_levels", func(table *schema.Blueprint) {
		table.ID()
		table.String("name").Unique()
		table.String("slug").Unique()
		table.String("description").Nullable()
		table.Integer("level").Default(0)
		table.Timestamps()
	})
}

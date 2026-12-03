package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func addUserAccessLevelIdToUsersTable(ctx context.Context) error {
	return schema.Alter(ctx, "users", func(table *schema.Blueprint) {
		table.ForeignID("user_access_level_id").Nullable().Constrained().NullOnDelete()
	})
}

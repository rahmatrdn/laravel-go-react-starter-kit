package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSidebarMenuUserAccessLevelTable(ctx context.Context) error {
	return schema.Create(ctx, "sidebar_menu_user_access_level", func(table *schema.Blueprint) {
		table.ForeignID("sidebar_menu_id").Constrained().CascadeOnDelete()
		table.ForeignID("user_access_level_id").Constrained().CascadeOnDelete()

		table.Unique("sidebar_menu_id", "user_access_level_id").Name("sidebar_menu_access_level_unique")
	})
}

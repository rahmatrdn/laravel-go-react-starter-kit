package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var SidebarMenu = factory.New(func(fake *factory.Faker) models.SidebarMenu {
	word := fake.Word()
	return models.SidebarMenu{
		Label:     word,
		Href:      "/" + word,
		Icon:      "circle",
		SortOrder: 0,
		IsActive:  true,
	}
})

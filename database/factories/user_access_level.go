package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var UserAccessLevel = factory.New(func(fake *factory.Faker) models.UserAccessLevel {
	name := fake.Unique().Word()
	return models.UserAccessLevel{
		Name:  name,
		Slug:  name,
		Level: 10,
	}
})

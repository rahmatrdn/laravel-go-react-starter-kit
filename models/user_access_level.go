package models

import "time"

type UserAccessLevel struct {
	ID          int64     `json:"id"`
	Name        string    `json:"name"`
	Slug        string    `json:"slug"`
	Description *string   `json:"description"`
	Level       int       `json:"level" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`

	Users        []User        `json:"users,omitzero" model:"has_many"`
	SidebarMenus []SidebarMenu `json:"sidebar_menus,omitzero" model:"belongs_to_many"`
}

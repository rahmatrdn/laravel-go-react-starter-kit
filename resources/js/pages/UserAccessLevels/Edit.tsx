import { Form, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import { Button, buttonVariants } from '../../components/ui/button';
import AppLayout from '../../layouts/AppLayout';
import type { UserAccessLevel } from '../../types/sidebar-menu';

interface Props {
    accessLevel: UserAccessLevel;
}

export default function UserAccessLevelsEdit({ accessLevel }: Props) {
    const isSuperAdmin = accessLevel.slug === 'super_admin';

    return (
        <AppLayout title={`Edit ${accessLevel.name}`}>
            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <Link
                        href="/user-access-levels"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Back to User Access Levels
                    </Link>
                </div>

                <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">Edit Access Level</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Update details for <span className="font-medium text-foreground">{accessLevel.name}</span>.
                        </p>
                    </div>

                    <Form
                        action={`/user-access-levels/${accessLevel.id}`}
                        method="put"
                        className="mt-6 flex flex-col gap-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            autoFocus
                                            defaultValue={accessLevel.name}
                                            aria-invalid={Boolean(errors.name)}
                                            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                                        />
                                        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="slug" className="text-sm font-medium">
                                            Slug
                                        </label>
                                        <input
                                            id="slug"
                                            name="slug"
                                            type="text"
                                            required
                                            readOnly={isSuperAdmin}
                                            defaultValue={accessLevel.slug}
                                            aria-invalid={Boolean(errors.slug)}
                                            className={
                                                isSuperAdmin
                                                    ? 'h-9 w-full rounded-lg border border-input bg-muted/50 px-3 font-mono text-sm text-muted-foreground outline-none'
                                                    : 'h-9 w-full rounded-lg border border-input bg-background px-3 font-mono text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20'
                                            }
                                        />
                                        {isSuperAdmin && (
                                            <p className="text-xs text-muted-foreground">
                                                The super_admin slug is protected and cannot be changed.
                                            </p>
                                        )}
                                        {errors.slug && <p className="text-xs text-destructive">{errors.slug}</p>}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="level" className="text-sm font-medium">
                                        Level
                                    </label>
                                    <input
                                        id="level"
                                        name="level"
                                        type="number"
                                        min={0}
                                        required
                                        defaultValue={accessLevel.level}
                                        aria-invalid={Boolean(errors.level)}
                                        className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                                    />
                                    {errors.level && <p className="text-xs text-destructive">{errors.level}</p>}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="description" className="text-sm font-medium">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={3}
                                        defaultValue={accessLevel.description ?? ''}
                                        placeholder="Optional description of this access level"
                                        aria-invalid={Boolean(errors.description)}
                                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                                    />
                                    {errors.description && (
                                        <p className="text-xs text-destructive">{errors.description}</p>
                                    )}
                                </div>

                                <div className="flex items-center justify-end gap-2.5 border-t border-border pt-5">
                                    <Link
                                        href="/user-access-levels"
                                        className={buttonVariants({ variant: 'outline' })}
                                    >
                                        Cancel
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Saving...' : 'Save Changes'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
}

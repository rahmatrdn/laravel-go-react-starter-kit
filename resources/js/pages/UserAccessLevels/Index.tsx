import { Link, router } from '@inertiajs/react';
import { Lock, Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '../../components/ui/badge';
import { Button, buttonVariants } from '../../components/ui/button';
import AppLayout from '../../layouts/AppLayout';
import type { UserAccessLevel } from '../../types/sidebar-menu';

interface Props {
    accessLevels: UserAccessLevel[];
}

export default function UserAccessLevelsIndex({ accessLevels }: Props) {
    const [levelToDelete, setLevelToDelete] = useState<UserAccessLevel | null>(null);
    const [deleting, setDeleting] = useState(false);

    function confirmDelete() {
        if (!levelToDelete) return;
        setDeleting(true);
        router.delete(`/user-access-levels/${levelToDelete.id}`, {
            onFinish: () => {
                setDeleting(false);
                setLevelToDelete(null);
            },
        });
    }

    return (
        <AppLayout title="User Access Levels">
            <div className="flex flex-col gap-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight">User Access Levels</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Access levels used to differentiate user roles and sidebar menu visibility.
                        </p>
                    </div>
                    <Link href="/user-access-levels/create" className={buttonVariants()}>
                        <Plus className="size-4" />
                        Add Access Level
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                    {accessLevels.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                <ShieldCheck className="size-6" />
                            </span>
                            <h3 className="mt-4 text-base font-semibold">No access levels found</h3>
                            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                Create a new user access level to start assigning roles and menu visibility.
                            </p>
                            <Link href="/user-access-levels/create" className={buttonVariants({ className: 'mt-5' })}>
                                <Plus className="size-4" />
                                Add Access Level
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-border bg-muted/50 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                                    <tr>
                                        <th className="px-5 py-3.5">Name</th>
                                        <th className="px-5 py-3.5">Slug</th>
                                        <th className="px-5 py-3.5">Level</th>
                                        <th className="px-5 py-3.5">Description</th>
                                        <th className="px-5 py-3.5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {accessLevels.map((item) => {
                                        const isSuperAdmin = item.slug === 'super_admin';

                                        return (
                                            <tr key={item.id} className="transition-colors hover:bg-muted/30">
                                                <td className="px-5 py-3.5 font-medium text-foreground">
                                                    <div className="flex items-center gap-2">
                                                        <span>{item.name}</span>
                                                        {isSuperAdmin && (
                                                            <Badge variant="secondary" className="gap-1 text-[11px]">
                                                                <Lock className="size-3" />
                                                                Protected
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
                                                    {item.slug}
                                                </td>
                                                <td className="px-5 py-3.5 text-muted-foreground">{item.level}</td>
                                                <td className="px-5 py-3.5 text-muted-foreground">
                                                    {item.description || '—'}
                                                </td>
                                                <td className="px-5 py-3.5">
                                                    <div className="flex items-center justify-end gap-1.5">
                                                        <Link
                                                            href={`/user-access-levels/${item.id}/edit`}
                                                            className={buttonVariants({
                                                                variant: 'ghost',
                                                                size: 'icon-sm',
                                                            })}
                                                            title={`Edit ${item.name}`}
                                                            aria-label={`Edit ${item.name}`}
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Link>
                                                        {!isSuperAdmin && (
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon-sm"
                                                                onClick={() => setLevelToDelete(item)}
                                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                                title={`Delete ${item.name}`}
                                                                aria-label={`Delete ${item.name}`}
                                                            >
                                                                <Trash2 className="size-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {levelToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-access-level-title"
                        className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl"
                    >
                        <h3 id="delete-access-level-title" className="text-base font-semibold">
                            Delete access level
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Are you sure you want to delete{' '}
                            <span className="font-medium text-foreground">{levelToDelete.name}</span>? Users assigned
                            to this level will have their access level cleared.
                        </p>
                        <div className="mt-6 flex justify-end gap-2.5">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setLevelToDelete(null)}
                                disabled={deleting}
                            >
                                Cancel
                            </Button>
                            <Button type="button" variant="destructive" onClick={confirmDelete} disabled={deleting}>
                                {deleting ? 'Deleting...' : 'Delete'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}

"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Button } from "../ui/button"
import { MoreHorizontal, Pencil, Trash } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { useTournaments } from "../../hooks/use-tournaments"
import { LoadingSpinner } from "../ui/loading-spinner"
import { Badge } from "../ui/badge"

export function TournamentsTable() {
  const navigate = useNavigate()
  const { tournaments, isLoading, deleteTournament } = useTournaments()
  const [isDeleting, setIsDeleting] = useState(null)

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this tournament?")) {
      setIsDeleting(id)
      await deleteTournament(id)
      setIsDeleting(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  // Make sure tournaments is an array before trying to map over it
  const tournamentsList = Array.isArray(tournaments) ? tournaments : []

  if (!tournamentsList.length) {
    return (
      <div className="rounded-md border">
        <div className="p-8 text-center text-muted-foreground">No tournaments found. Create one to get started.</div>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tournament</TableHead>
            <TableHead>Match Type</TableHead>
            <TableHead className="hidden md:table-cell">Dates</TableHead>
            <TableHead className="hidden md:table-cell">Ball Type</TableHead>
            <TableHead className="hidden md:table-cell">Pitch Type</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tournamentsList.map((tournament) => (
            <TableRow key={tournament.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={tournament.logo || "/assets/placeholder.svg"} alt={tournament.name} />
                    <AvatarFallback>{tournament.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{tournament.name}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{tournament.matchType}</Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {new Date(tournament.startDate).toLocaleDateString()} -{" "}
                {new Date(tournament.endDate).toLocaleDateString()}
              </TableCell>
              <TableCell className="hidden md:table-cell">{tournament.ballType}</TableCell>
              <TableCell className="hidden md:table-cell">{tournament.pitchType}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate(`/dashboard/tournaments/${tournament.id}`)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDelete(tournament.id)}
                      disabled={isDeleting === tournament.id}
                    >
                      {isDeleting === tournament.id ? (
                        <>
                          <LoadingSpinner className="mr-2 h-4 w-4" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </>
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}


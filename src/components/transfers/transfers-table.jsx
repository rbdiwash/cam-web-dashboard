"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { usePlayers } from "@/hooks/use-players"
import { useTeams } from "@/hooks/use-teams"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { RefreshCw } from "lucide-react"

export function TransfersTable() {
  const { players, isLoading, transferPlayer } = usePlayers()
  const { teams } = useTeams()
  const [isTransferring, setIsTransferring] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState("")
  const [transferDialogOpen, setTransferDialogOpen] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState(null)

  const handleTransfer = async () => {
    if (!selectedPlayer || !selectedTeam) return

    setIsTransferring(selectedPlayer.id)
    try {
      await transferPlayer(selectedPlayer.id, selectedTeam)
      setTransferDialogOpen(false)
      setSelectedTeam("")
      setSelectedPlayer(null)
    } catch (error) {
      console.error("Error transferring player:", error)
    } finally {
      setIsTransferring(null)
    }
  }

  const openTransferDialog = (player) => {
    setSelectedPlayer(player)
    setSelectedTeam("")
    setTransferDialogOpen(true)
  }

  const getTeamName = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.name : "No Team"
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!players || players.length === 0) {
    return (
      <div className="rounded-md border">
        <div className="p-8 text-center text-muted-foreground">No players found for transfer.</div>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Player</TableHead>
              <TableHead>Current Team</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {players.map((player) => (
              <TableRow key={player.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={player.profilePicture || "/placeholder.svg"} alt={player.fullName} />
                      <AvatarFallback>{player.fullName.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{player.fullName}</div>
                      <div className="text-xs text-muted-foreground">{player.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getTeamName(player.teamId)}</TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openTransferDialog(player)}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Transfer
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={transferDialogOpen} onOpenChange={setTransferDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Player</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {selectedPlayer && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={selectedPlayer.profilePicture || "/placeholder.svg"}
                      alt={selectedPlayer.fullName}
                    />
                    <AvatarFallback>{selectedPlayer.fullName.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{selectedPlayer.fullName}</div>
                    <div className="text-sm text-muted-foreground">
                      Current Team: {getTeamName(selectedPlayer.teamId)}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Select New Team</label>
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.id} disabled={team.id === selectedPlayer.teamId}>
                          {team.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTransferDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleTransfer} disabled={!selectedTeam || isTransferring}>
              {isTransferring ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  Transferring...
                </>
              ) : (
                "Confirm Transfer"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}


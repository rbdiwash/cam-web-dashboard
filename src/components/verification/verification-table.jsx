"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Eye } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useNavigate } from "react-router-dom";

import { usePlayers } from "@/hooks/use-players"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export function VerificationTable() {
  const router = useRouter()
  const { players, isLoading, verifyPlayer } = usePlayers()
  const [isVerifying, setIsVerifying] = useState(null)

  const handleVerify = async (id, type, status) => {
    setIsVerifying(`${id}-${type}`)
    try {
      await verifyPlayer(id, {
        [type === "identity" ? "identityVerified" : "paymentVerified"]: status,
      })
    } catch (error) {
      console.error(`Error ${status ? "verifying" : "rejecting"} player:`, error)
    } finally {
      setIsVerifying(null)
    }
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
        <div className="p-8 text-center text-muted-foreground">No players found for verification.</div>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Player</TableHead>
            <TableHead>Identity Verification</TableHead>
            <TableHead>Payment Verification</TableHead>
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
              <TableCell>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={player.identityVerified ? "success" : "destructive"}
                    className="flex items-center gap-1"
                  >
                    {player.identityVerified ? (
                      <>
                        <CheckCircle className="h-3 w-3" />
                        <span>Verified</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" />
                        <span>Pending</span>
                      </>
                    )}
                  </Badge>
                  {player.identityDocument && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Identity Document</DialogTitle>
                        </DialogHeader>
                        <div className="p-4 border rounded-md">
                          <p className="text-sm text-muted-foreground">Document would be displayed here</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
                {!player.identityVerified && (
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700"
                      onClick={() => handleVerify(player.id, "identity", true)}
                      disabled={isVerifying === `${player.id}-identity`}
                    >
                      {isVerifying === `${player.id}-identity` ? (
                        <LoadingSpinner className="h-3 w-3 mr-1" />
                      ) : (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      )}
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                      onClick={() => handleVerify(player.id, "identity", false)}
                      disabled={isVerifying === `${player.id}-identity`}
                    >
                      <XCircle className="h-3 w-3 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={player.paymentVerified ? "success" : "destructive"}
                    className="flex items-center gap-1"
                  >
                    {player.paymentVerified ? (
                      <>
                        <CheckCircle className="h-3 w-3" />
                        <span>Verified</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" />
                        <span>Pending</span>
                      </>
                    )}
                  </Badge>
                  {player.paymentDocument && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Payment Document</DialogTitle>
                        </DialogHeader>
                        <div className="p-4 border rounded-md">
                          <p className="text-sm text-muted-foreground">Payment proof would be displayed here</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
                {!player.paymentVerified && (
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700"
                      onClick={() => handleVerify(player.id, "payment", true)}
                      disabled={isVerifying === `${player.id}-payment`}
                    >
                      {isVerifying === `${player.id}-payment` ? (
                        <LoadingSpinner className="h-3 w-3 mr-1" />
                      ) : (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      )}
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                      onClick={() => handleVerify(player.id, "payment", false)}
                      disabled={isVerifying === `${player.id}-payment`}
                    >
                      <XCircle className="h-3 w-3 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </TableCell>
              <TableCell>
                <Button variant="outline" size="sm" onClick={() => router.push(`/dashboard/players/${player.id}`)}>
                  View Details
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}


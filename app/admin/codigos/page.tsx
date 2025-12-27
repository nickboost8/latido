"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CouponService } from "@/lib/services/coupon-service"
import type { Coupon } from "@/lib/types/admin"
import { Plus, Edit, Trash2, Tag } from "lucide-react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { CouponModal } from "@/components/admin/coupon-modal"

export default function AdminCodigosPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null)

  useEffect(() => {
    loadCoupons()
  }, [])

  const loadCoupons = () => {
    const data = CouponService.getCoupons()
    setCoupons(data)
  }

  const handleCreate = () => {
    setEditingCoupon(null)
    setModalOpen(true)
  }

  const handleEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon)
    setModalOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este cupón?")) {
      CouponService.deleteCoupon(id)
      loadCoupons()
    }
  }

  const handleModalClose = (saved: boolean) => {
    setModalOpen(false)
    setEditingCoupon(null)
    if (saved) {
      loadCoupons()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl mb-1">Códigos y Cupones</h2>
          <p className="text-muted-foreground">Administra códigos de descuento y beneficios especiales</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Crear Cupón
        </Button>
      </div>

      {coupons.length === 0 ? (
        <Card className="glass p-12 text-center">
          <Tag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">No hay cupones creados aún</p>
          <Button onClick={handleCreate} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Crear primer cupón
          </Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coupons.map((coupon, index) => {
            const isExpired = new Date(coupon.validUntil) < new Date()
            const isExhausted = coupon.currentUses >= coupon.maxUses
            const usagePercentage = (coupon.currentUses / coupon.maxUses) * 100

            return (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="glass p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Tag className="h-5 w-5 text-primary" />
                      <span className="font-mono font-bold text-lg">{coupon.code}</span>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        !coupon.active || isExpired || isExhausted
                          ? "bg-gray-500/20 text-gray-500"
                          : "bg-green-500/20 text-green-500"
                      }
                    >
                      {!coupon.active ? "Inactivo" : isExpired ? "Expirado" : isExhausted ? "Agotado" : "Activo"}
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Descuento</p>
                      <p className="font-semibold text-xl text-primary">
                        {coupon.type === "percentage" ? `${coupon.value}%` : `$${coupon.value.toLocaleString()}`}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1 text-sm">
                        <span className="text-muted-foreground">Usos</span>
                        <span className="font-medium">
                          {coupon.currentUses} / {coupon.maxUses}
                        </span>
                      </div>
                      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-primary rounded-full"
                          style={{ width: `${usagePercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-sm">
                      <p className="text-muted-foreground">Vigencia</p>
                      <p>
                        {new Date(coupon.validFrom).toLocaleDateString("es-CO", { month: "short", day: "numeric" })} -{" "}
                        {new Date(coupon.validUntil).toLocaleDateString("es-CO", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleEdit(coupon)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(coupon.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}

      {modalOpen && <CouponModal coupon={editingCoupon} onClose={handleModalClose} />}
    </div>
  )
}

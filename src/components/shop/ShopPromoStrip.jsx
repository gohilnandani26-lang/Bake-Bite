import { useState } from 'react'
import { Check, Copy, Gift, Truck } from 'lucide-react'
import { useStore } from '../../hooks/useStore'
import { FREE_DELIVERY_THRESHOLD } from '../../context/storeContextInstance'
import { formatINR } from '../../utils/currency'



export default function ShopPromoStrip() {
  const [copied, setCopied] = useState(false)
  const { showToast } = useStore()

  return (
    <div className="border-y border-chocolate/10 bg-pink-blush/65">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-xs font-medium text-chocolate sm:justify-start sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-4 w-4 text-caramel-dark" />
            <span>Free delivery over {formatINR(FREE_DELIVERY_THRESHOLD)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gift className="h-4 w-4 text-caramel-dark" />
            <span>
              Flat <strong>20% off</strong> orders over {formatINR(699)}
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

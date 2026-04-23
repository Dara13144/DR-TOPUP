import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

function generateOrderNumber(): string {
  const prefix = 'KIRA'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `${prefix}${timestamp}${random}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { gameId, productId, playerId, zoneId, playerName, customerName, customerEmail, customerPhone, amount } = body

    const supabase = createClient()

    const orderNumber = generateOrderNumber()
    const md5Hash = crypto.createHash('md5').update(`${orderNumber}-${Date.now()}`).digest('hex')

    // Create order
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        game_id: gameId,
        product_id: productId,
        player_id: playerId,
        zone_id: zoneId || null,
        player_name: playerName || null,
        customer_name: customerName || null,
        customer_email: customerEmail || null,
        customer_phone: customerPhone || null,
        amount_usd: amount || 1.00,
        currency: 'USD',
        md5_hash: md5Hash,
        status: 'PENDING',
      })
      .select()
      .single()

    if (error) {
      console.error('Order creation error:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    // Generate simple QR (mock for now)
    const qrCode = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ORDER:${orderNumber}`

    return NextResponse.json({
      success: true,
      qrCode,
      orderNumber,
      amount: amount || 1.00,
      md5: md5Hash,
    })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

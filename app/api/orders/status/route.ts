import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const { orderNumber, md5 } = await req.json()
    const supabase = createClient()

    let query = supabase.from('orders').select('*, games(*), products(*)')

    if (orderNumber) {
      query = query.eq('order_number', orderNumber)
    } else if (md5) {
      query = query.eq('md5_hash', md5)
    } else {
      return NextResponse.json({ success: false, error: 'Order number or MD5 required' }, { status: 400 })
    }

    const { data: order, error } = await query.single()

    if (error || !order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 })
    }

    const isSimulation = process.env.PAYMENT_SIMULATION_MODE === 'true'

    if (isSimulation && order.status === 'PENDING') {
      await supabase
        .from('orders')
        .update({
          status: 'DELIVERED',
          paid_at: new Date().toISOString(),
          delivered_at: new Date().toISOString(),
        })
        .eq('id', order.id)

      order.status = 'DELIVERED'
    }

    return NextResponse.json({
      success: true,
      order: {
        orderNumber: order.order_number,
        status: order.status,
        amount: order.amount_usd,
        playerId: order.player_id,
        playerName: order.player_name,
        gameName: order.games?.name,
        productName: order.products?.name,
        diamonds: order.products?.diamonds,
        createdAt: order.created_at,
        paidAt: order.paid_at,
        deliveredAt: order.delivered_at,
      },
    })
  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json({ success: false, error: 'Failed to check order' }, { status: 500 })
  }
}

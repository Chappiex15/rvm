import { NextResponse } from 'next/server';

/**
 * POST /api/machine/deposit
 * Used by RVM hardware to log a successful recycling transaction.
 */
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { machineId, userId, itemType, barcode } = data;

    // Validation
    if (!machineId || !userId || !itemType) {
      return NextResponse.json({ error: 'Missing required transaction data' }, { status: 400 });
    }

    // Logic to calculate points based on itemType
    const pointsMap: Record<string, number> = {
      'plastic': 10,
      'can': 15,
      'glass': 20
    };

    const pointsEarned = pointsMap[itemType] || 5;
    const cashValue = pointsEarned * 0.05; // 0.05 per point

    console.log(`[RVM Hardware] Deposit logged: User ${userId} deposited ${itemType} at ${machineId}. Earned ${pointsEarned} pts.`);

    // In a real scenario, we would:
    // 1. Insert transaction record
    // 2. Update user points balance
    // 3. Update machine fill levels

    return NextResponse.json({ 
      success: true, 
      transaction: {
        points: pointsEarned,
        cash: cashValue,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Transaction failed' }, { status: 500 });
  }
}

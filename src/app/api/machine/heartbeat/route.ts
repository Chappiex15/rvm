import { NextResponse } from 'next/server';

/**
 * POST /api/machine/heartbeat
 * Used by RVM hardware to report status and fill levels.
 */
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { machineId, fillPlastic, fillCan, status } = data;

    // Validation
    if (!machineId) {
      return NextResponse.json({ error: 'machineId is required' }, { status: 400 });
    }

    console.log(`[RVM Hardware] Heartbeat received from ${machineId}: Plastic ${fillPlastic}%, Can ${fillCan}%, Status: ${status}`);

    // In a real scenario, we would update Supabase here:
    // await supabase.from('rvm_machines').update({ 
    //   fill_level_plastic: fillPlastic, 
    //   fill_level_can: fillCan, 
    //   status: status,
    //   last_heartbeat: new Date() 
    // }).eq('id', machineId);

    return NextResponse.json({ 
      success: true, 
      timestamp: new Date().toISOString(),
      command: 'none' // Can be used to send remote commands back to machine (e.g. 'reboot', 'lock')
    });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 500 });
  }
}

// AutoLux Detailing - API Endpoints (Webhooks)
export const API_ENDPOINTS = {
  contact: '',
  vehicle: '',
  condition: '',
  package: '',
  extras: '',
  schedule: '',
  finalSubmission: '',
}

export interface ApiResponse {
  success: boolean
  message?: string
  error?: string
}

export async function sendStepData(step: string, data: any): Promise<ApiResponse> {
  const webhookUrl = (API_ENDPOINTS as any)[step]
  if (!webhookUrl) {
    return { success: true, message: `Step processed (no webhook configured for ${step})` }
  }
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, step, timestamp: new Date().toISOString(), source: 'autolux-detailing-quote-form' }),
    })
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    return { success: true, message: `${step} data sent successfully` }
  } catch (error) {
    console.error(`Error sending ${step} data:`, error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export async function sendFinalSubmission(data: any): Promise<ApiResponse> {
  return sendStepData('finalSubmission', data)
}

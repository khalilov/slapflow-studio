import { type Config } from 'slapflow'
import demoCheckout from '../tmp/demos/checkout.json'
import demoClient from '../tmp/demos/client.json'
import demoGateway from '../tmp/demos/gateway.json'
import demoSimulation from '../tmp/demos/simulation.json'

export const DEMOS: Record<string, { label: string; config: Config }> = {
  checkout: { label: 'checkout (conditions)', config: demoCheckout as unknown as Config },
  gateway: { label: 'gateway (fetch + catch)', config: demoGateway as unknown as Config },
  client: { label: 'client (runtime)', config: demoClient as unknown as Config },
  simulation: { label: 'simulation (runtime)', config: demoSimulation as unknown as Config },
}

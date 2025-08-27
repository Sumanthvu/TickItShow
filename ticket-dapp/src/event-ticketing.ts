import { GreeterCreated as GreeterCreatedEvent } from "../generated/EventTicketing/EventTicketing"
import { GreeterCreated } from "../generated/schema"

export function handleGreeterCreated(event: GreeterCreatedEvent): void {
  let entity = new GreeterCreated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.greeterAddress = event.params.greeterAddress
  entity.message = event.params.message

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

import { type Component } from "solid-js"
import { DialogSelectServer } from "./dialog-select-server"

export const SettingsServers: Component = () => {
  return (
    <div class="flex flex-col h-full overflow-hidden">
      <div class="flex flex-col flex-1 min-h-0 [&_[data-slot=dialog-root]]:h-full [&_[data-slot=dialog-body]]:h-full [&_[data-slot=dialog-body]]:max-w-none [&_[data-slot=dialog-header]]:px-4 [&_[data-slot=dialog-body]]:px-0 sm:[&_[data-slot=dialog-header]]:px-10">
        <DialogSelectServer />
      </div>
    </div>
  )
}

"use client"

import {
  ProgressList,
  ProgressListItem,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

export default function ProgressListPreskokDemo() {
  return (
    <div className="w-2xl max-w-full">
      <ProgressList aria-label="Vehicle import" selectedKey="inspection">
        <ProgressListItem id="upload">Upload</ProgressListItem>
        <ProgressListItem id="inspection">Inspection</ProgressListItem>
        <ProgressListItem id="pricing">Pricing</ProgressListItem>
        <ProgressListItem id="publish">Publish</ProgressListItem>
      </ProgressList>
    </div>
  )
}

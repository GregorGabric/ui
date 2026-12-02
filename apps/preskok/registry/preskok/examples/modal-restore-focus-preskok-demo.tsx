"use client"

import { useRef, useState } from "react"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/registry/preskok/ui/preskok-ui/modal"

interface Draft {
  id: number
  name: string
}

export default function ModalRestoreFocusPreskokDemo() {
  const [drafts, setDrafts] = useState<Draft[]>([
    { id: 1, name: "Golf 1.6 TDI" },
    { id: 2, name: "Octavia 2.0 TDI" },
  ])

  const nextIdRef = useRef(3)
  const newDraftRef = useRef<HTMLButtonElement>(null)

  function addDraft() {
    const id = nextIdRef.current
    nextIdRef.current += 1
    setDrafts((items) => [...items, { id, name: `Draft ${id}` }])
  }

  function deleteDraft(id: number) {
    setDrafts((items) => items.filter((item) => item.id !== id))
  }

  return (
    <div className="grid w-sm max-w-full gap-3">
      <ul className="divide-y rounded-lg border text-sm/6">
        {drafts.map((draft) => (
          <li
            key={draft.id}
            className="flex items-center justify-between gap-3 px-3 py-2"
          >
            {draft.name}
            <Modal>
              <Button
                intent="plain"
                size="sm"
                aria-label={`Delete ${draft.name}`}
              >
                Delete
              </Button>
              {/* On cancel, focus returns to this row's Delete button. After a delete that
                  button is gone (defaultTarget is null), so focus moves to New draft. */}
              <ModalContent
                role="alertdialog"
                size="sm"
                restoreFocus={({ defaultTarget }) =>
                  defaultTarget ?? newDraftRef.current
                }
              >
                {({ close }) => (
                  <>
                    <ModalHeader>
                      <ModalTitle>Delete draft?</ModalTitle>
                      <ModalDescription>
                        {draft.name} will be removed from your drafts.
                      </ModalDescription>
                    </ModalHeader>
                    <ModalFooter>
                      <ModalClose>Cancel</ModalClose>
                      <Button
                        intent="danger"
                        onPress={() => {
                          close()
                          deleteDraft(draft.id)
                        }}
                      >
                        Delete
                      </Button>
                    </ModalFooter>
                  </>
                )}
              </ModalContent>
            </Modal>
          </li>
        ))}
        {drafts.length === 0 && (
          <li className="px-3 py-2 text-muted-foreground">No drafts</li>
        )}
      </ul>
      <Button ref={newDraftRef} intent="outline" onPress={addDraft}>
        New draft
      </Button>
    </div>
  )
}

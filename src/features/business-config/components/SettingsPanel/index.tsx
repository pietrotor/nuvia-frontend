import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from 'design-system-eduno'

import type { ISettingsPanelProps } from './types'

/**
 * The single surface of an open section: one title, one explanation, one column of
 * questions and one save bar. Nothing inside draws another box.
 */
export const SettingsPanel = ({
  title,
  description,
  children,
  footer,
  onSubmit
}: ISettingsPanelProps) => {
  const body = (
    <>
      <CardContent className="flex flex-col gap-7">{children}</CardContent>
      {footer}
    </>
  )

  return (
    <Card>
      <CardHeader className="gap-1.5 space-y-0 pb-5">
        <CardTitle className="text-lg">{title}</CardTitle>
        {description ? (
          <CardDescription className="leading-relaxed">
            {description}
          </CardDescription>
        ) : null}
      </CardHeader>

      {onSubmit ? (
        <form
          noValidate
          onSubmit={event => {
            event.preventDefault()
            onSubmit()
          }}
        >
          {body}
        </form>
      ) : (
        body
      )}
    </Card>
  )
}

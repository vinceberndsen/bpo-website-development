'use client'

import { useActionState } from 'react'
import { submitInterest } from '@/app/actions/forms'
import { initialFormState, locationPreferenceKeys } from '@/lib/forms/schema'
import { buttonStyles } from '@/components/ui-kit/button-link'
import { cn } from '@/lib/utils'
import {
  AntiSpamFields,
  ChoiceGroup,
  FormStatusMessage,
  NotConfiguredNotice,
  PrivacyCheckbox,
  TextField,
  type FormDict,
} from './fields'

export function InterestForm({
  dict,
  locale,
  privacyHref,
  configured,
}: {
  dict: FormDict
  locale: string
  privacyHref: string
  configured: boolean
}) {
  const [state, action, pending] = useActionState(submitInterest, initialFormState)
  const f = dict.candidate.fields
  const common = { dict, state }

  return (
    <form action={action} noValidate className="relative flex flex-col gap-6" key={state.status === 'sent' ? 'sent' : 'form'}>
      {!configured && <NotConfiguredNotice dict={dict} />}
      <AntiSpamFields dict={dict} locale={locale} />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="fullName" label={f.fullName} required autoComplete="name" {...common} />
        <TextField name="email" label={f.email} type="email" required autoComplete="email" {...common} />
        <TextField name="country" label={f.country} required autoComplete="country-name" {...common} />
        <TextField name="citizenship" label={f.citizenship} hint={f.citizenshipHint} {...common} />
      </div>
      <TextField name="languages" label={f.languages} hint={f.languagesHint} required multiline {...common} />
      <TextField name="experience" label={f.experience} hint={f.experienceHint} required multiline {...common} />
      <ChoiceGroup
        name="location"
        legend={f.location}
        type="radio"
        required
        options={locationPreferenceKeys.map((k) => ({ value: k, label: dict.candidate.locationOptions[k] }))}
        {...common}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="earliestStart" label={f.earliestStart} hint={f.earliestStartHint} {...common} />
        <TextField name="profileUrl" label={f.profileUrl} type="url" autoComplete="url" {...common} />
      </div>
      <TextField name="message" label={f.message} multiline {...common} />

      <div className="flex flex-col gap-3 border-t pt-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{f.dataNote}</p>
        <PrivacyCheckbox href={privacyHref} linkText={dict.common.recruitmentPrivacyLinkText} {...common} />
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            name="followUp"
            aria-describedby="followUp-hint"
            className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
          />
          <span>
            {f.followUp}
            <span id="followUp-hint" className="mt-1 block text-muted-foreground">
              {f.followUpHint}
            </span>
          </span>
        </label>
      </div>

      <FormStatusMessage state={state} dict={dict} />

      <button type="submit" disabled={pending} className={cn(buttonStyles.base, buttonStyles.primary, 'self-start px-6')}>
        {pending ? dict.common.submitting : dict.common.submitInterest}
      </button>
    </form>
  )
}

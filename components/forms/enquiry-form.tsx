'use client'

import { useActionState } from 'react'
import { submitEnquiry } from '@/app/actions/forms'
import { initialFormState, languageOptionKeys, vacancyTypeKeys } from '@/lib/forms/schema'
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

/** Employer enquiry form for discussing real vacancies. */
export function EnquiryForm({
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
  const [state, action, pending] = useActionState(submitEnquiry, initialFormState)
  const f = dict.enquiry.fields
  const common = { dict, state }

  return (
    <form action={action} noValidate className="relative flex flex-col gap-6" key={state.status === 'sent' ? 'sent' : 'form'}>
      {!configured && <NotConfiguredNotice dict={dict} />}
      <AntiSpamFields dict={dict} locale={locale} />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="name" label={f.name} required autoComplete="name" {...common} />
        <TextField name="email" label={f.workEmail} type="email" required autoComplete="email" {...common} />
        <TextField name="company" label={f.company} required autoComplete="organization" className="sm:col-span-2" {...common} />
      </div>

      <ChoiceGroup
        name="vacancyTypes"
        legend={f.vacancyTypes}
        type="checkbox"
        required
        options={vacancyTypeKeys.map((k) => ({ value: k, label: dict.enquiry.vacancyTypeOptions[k] }))}
        {...common}
      />
      <ChoiceGroup
        name="languages"
        legend={f.languages}
        hint={f.languagesHint}
        type="checkbox"
        required
        options={languageOptionKeys.map((k) => ({ value: k, label: dict.enquiry.languageOptions[k] }))}
        {...common}
      />
      <TextField name="otherLanguage" label={f.otherLanguage} hint={f.otherLanguageHint} {...common} />
      <TextField name="locations" label={f.locations} hint={f.locationsHint} required {...common} />
      <TextField name="message" label={f.message} hint={f.messageHint} required multiline {...common} />

      <div className="flex flex-col gap-4 border-t pt-6">
        <PrivacyCheckbox href={privacyHref} linkText={dict.common.privacyLinkText} {...common} />
        <label className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="marketing" className="mt-1 size-4 shrink-0 accent-[var(--accent)]" />
          <span>{f.marketing}</span>
        </label>
      </div>

      <FormStatusMessage state={state} dict={dict} />

      <button type="submit" disabled={pending} className={cn(buttonStyles.base, buttonStyles.primary, 'self-start px-6')}>
        {pending ? dict.common.submitting : dict.common.submit}
      </button>
    </form>
  )
}

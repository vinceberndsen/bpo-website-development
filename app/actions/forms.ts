'use server'

import { deliver } from '@/lib/forms/delivery'
import {
  check,
  isLikelySpam,
  languageOptionKeys,
  list,
  locationPreferenceKeys,
  text,
  vacancyTypeKeys,
  type ErrorKey,
  type FormState,
} from '@/lib/forms/schema'
import { isLocale } from '@/lib/i18n/config'

function finish(errors: Record<string, ErrorKey>, values: FormState['values']): FormState | null {
  return Object.keys(errors).length ? { status: 'invalid', errors, values } : null
}

/** Employer enquiry about real vacancies. Relavique does not offer managed-team services. */
export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    name: text(formData, 'name'),
    email: text(formData, 'email'),
    company: text(formData, 'company'),
    vacancyTypes: list(formData, 'vacancyTypes', vacancyTypeKeys),
    languages: list(formData, 'languages', languageOptionKeys),
    otherLanguage: text(formData, 'otherLanguage'),
    locations: text(formData, 'locations'),
    message: text(formData, 'message'),
  }
  const privacy = formData.get('privacy') === 'on'
  const marketing = formData.get('marketing') === 'on'

  if (isLikelySpam(formData)) return { status: 'spam', errors: {}, values }

  const errors: Record<string, ErrorKey> = {}
  const set = (field: string, error: ErrorKey | null) => {
    if (error) errors[field] = error
  }
  set('name', check(values.name, { required: true, max: 120 }))
  set('email', check(values.email, { required: true, max: 200, kind: 'email' }))
  set('company', check(values.company, { required: true, max: 160 }))
  if (!values.vacancyTypes.length) errors.vacancyTypes = 'selectOne'
  if (!values.languages.length) errors.languages = 'selectOne'
  set('otherLanguage', check(values.otherLanguage, { required: values.languages.includes('other'), max: 200 }))
  set('locations', check(values.locations, { required: true, max: 200 }))
  set('message', check(values.message, { required: true, max: 4000 }))
  if (!privacy) errors.privacy = 'privacy'

  const invalid = finish(errors, values)
  if (invalid) return invalid

  const locale = text(formData, 'locale')
  const result = await deliver('enquiry', { ...values, marketingConsent: marketing, locale: isLocale(locale) ? locale : 'en' })
  return { status: result, errors: {}, values: result === 'sent' ? {} : values }
}

/**
 * Candidate registration of interest. Deliberately collects no files, CVs, ID or passport
 * numbers, dates of birth or special-category data.
 */
export async function submitInterest(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    fullName: text(formData, 'fullName'),
    email: text(formData, 'email'),
    country: text(formData, 'country'),
    citizenship: text(formData, 'citizenship'),
    languages: text(formData, 'languages'),
    experience: text(formData, 'experience'),
    location: text(formData, 'location'),
    earliestStart: text(formData, 'earliestStart'),
    profileUrl: text(formData, 'profileUrl'),
    message: text(formData, 'message'),
  }
  const privacy = formData.get('privacy') === 'on'

  if (isLikelySpam(formData)) return { status: 'spam', errors: {}, values }

  const errors: Record<string, ErrorKey> = {}
  const set = (field: string, error: ErrorKey | null) => {
    if (error) errors[field] = error
  }
  set('fullName', check(values.fullName, { required: true, max: 120 }))
  set('email', check(values.email, { required: true, max: 200, kind: 'email' }))
  set('country', check(values.country, { required: true, max: 100 }))
  set('citizenship', check(values.citizenship, { max: 100 }))
  set('languages', check(values.languages, { required: true, max: 500 }))
  set('experience', check(values.experience, { required: true, max: 2000 }))
  if (!(locationPreferenceKeys as readonly string[]).includes(values.location)) errors.location = 'required'
  set('earliestStart', check(values.earliestStart, { max: 100 }))
  set('profileUrl', check(values.profileUrl, { max: 300, kind: 'url' }))
  set('message', check(values.message, { max: 2000 }))
  if (!privacy) errors.privacy = 'privacy'

  const invalid = finish(errors, values)
  if (invalid) return invalid

  const locale = text(formData, 'locale')
  const followUpAfterPlacement = formData.get('followUp') === 'on'
  const result = await deliver('candidate', {
    ...values,
    followUpAfterPlacement,
    locale: isLocale(locale) ? locale : 'en',
  })
  return { status: result, errors: {}, values: result === 'sent' ? {} : values }
}

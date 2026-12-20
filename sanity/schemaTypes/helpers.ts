import { defineField } from 'sanity'

type Kind = 'string' | 'text' | 'body'

/** একই ঘর বাংলা ও English-এ: name_bn, name_en */
export function bi(name: string, title: string, kind: Kind = 'string', opts: { required?: boolean; group?: string } = {}) {
  const make = (lang: 'bn' | 'en') =>
    defineField({
      name: `${name}_${lang}`,
      title: `${title} (${lang === 'bn' ? 'বাংলা' : 'English'})`,
      type: kind === 'body' ? 'array' : kind,
      ...(kind === 'body' ? { of: [{ type: 'block' }, { type: 'image', options: { hotspot: true }, fields: [{ name: 'caption', type: 'string', title: 'ক্যাপশন' }] }] } : {}),
      ...(kind === 'text' ? { rows: 4 } : {}),
      ...(opts.group ? { group: opts.group } : {}),
      ...(opts.required && lang === 'bn' ? { validation: (r: any) => r.required() } : {}),
    } as any)
  return [make('bn'), make('en')]
}

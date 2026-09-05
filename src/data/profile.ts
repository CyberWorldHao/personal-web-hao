export interface Profile {
  name: string;
  title: string;
  email: string;
  phone1: string;
  link1?: { label: string; url: string };
  link2?: { label: string; url: string };
  link3?: { label: string; url: string };
  company: string;
  location: string;
}

export const profile: Profile = {
  name: 'CHONG WEI HAO',
  title: 'Full-Stack Developer',
  email: 'ahaoahao2000@gmail.com',
  phone1: '+60 17-7296988',
  link1: { label: 'Website', url: 'https://ahaoahao.netlify.app/' },
  link2: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/wei-hao-chong-32a29a211/',
  },
  link3: { label: 'GitHub', url: 'https://github.com/CyberWorldHao' },
  company: 'Hornet Tech Pte Ltd',
  location:
    '7, Jalan Setia 12/22, Taman Setia Indah 81100, Johor Bahru, Johor, Malaysia.',
};

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = (
  configuredSiteUrl && configuredSiteUrl.length > 0
    ? configuredSiteUrl
    : 'https://personal-web-hao.web.app'
).replace(/\/$/, '');

export function profileLinks(
  data: Profile,
): Array<{ label: string; url: string }> {
  return [data.link1, data.link2, data.link3].filter(
    (link): link is { label: string; url: string } => Boolean(link),
  );
}

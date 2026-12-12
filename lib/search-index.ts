import { getProjects, getPosts } from './content'
import { courseRows } from './course-primers'
import { recentFirst, eventId } from './life-timeline'
import { getWikiPages } from './wiki'

export function searchIndex() {
  return [
    ...['Home','Projects','Experience','Wiki','Courses','Writing','About','Contact','Resume','CV','Sites','Story','Interactive'].map(title => ({
      title, kind: 'Page', detail: '', href: title === 'Home' ? '/' : title === 'Courses' ? '/wiki/courses' : '/' + title.toLowerCase(),
    })),
    ...getProjects().map(p => ({title:p.title, kind:'Project', detail:[...p.tags,p.excerpt].join(' '), href:'/projects/'+p.slug})),
    ...courseRows.map(p => ({title:p.title,kind:'Course',detail:p.domain+' '+p.subtitle+' '+p.tags.join(' '),href:'/wiki/'+p.slug})),
    ...getWikiPages().map(p => ({title:p.title,kind:'Wiki',detail:p.lesson.question+' '+p.tags.join(' '),href:'/wiki/'+p.slug})),
    ...recentFirst.map(e => ({title:e.title,kind:'Experience',detail:[e.role,e.body,e.when].join(' '),href:'/experience#'+eventId(e)})),
    ...getPosts().map(p => ({title:p.title,kind:'Writing',detail:p.excerpt,href:'/writing/'+p.slug})),
  ]
}

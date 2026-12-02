export const topics = {
  "tsel-i-vybor": {
    name: "Цели и мотивация",
    description: "Чего я хочу и почему к одним целям тянет, а для других приходится искать силы?",
  },
  resheniya: {
    name: "Как мы принимаем решения",
    description: "Почему из нескольких вариантов я выбираю именно этот? Что влияет на мой выбор?",
  },
  samoobman: {
    name: "Страх и самообман",
    description: "Как отличить реальный риск от убедительного объяснения, за которым прячется страх?",
  },
  prokrastinatsiya: {
    name: "Привычки и прокрастинация",
    description: "Почему я откладываю важное и возвращаюсь к привычкам, которые мне мешают?",
  },
  izmeneniya: {
    name: "Как менять поведение",
    description: "Что я могу попробовать в своей ситуации и как понять, сработало ли это?",
  },
} as const;

export type TopicId = keyof typeof topics;
export const topicIds = Object.keys(topics) as TopicId[];

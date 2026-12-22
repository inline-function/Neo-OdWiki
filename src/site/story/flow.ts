let pendingChapter: string | null = null

export function markAutoContinue(chapterId: string) {
  pendingChapter = chapterId
}

export function peekAutoContinue(chapterId: string): boolean {
  return pendingChapter === chapterId
}

export function clearAutoContinue(chapterId: string) {
  if (pendingChapter === chapterId) pendingChapter = null
}

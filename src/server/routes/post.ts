import { Elysia, t } from 'elysia'
import { PostController } from '@controller'
import { Post } from '@schemas'

const controller = new PostController()

export const postRoutes = new Elysia({ prefix: '/posts' })

  .get('/:id', ({ params: { id } }) => controller.getById(id), {
    params: t.Object({
      id: t.String()
    }),
  })

  .get('/', () => controller.getAll(), {
    response: t.Array(Post.Entity),
  })

  .post('/', ({ body }) => controller.create(body), {
    body: Post.Create,
    response: Post.Entity,
  })

  .put('/:id', ({ params: { id }, body }) => controller.update(id, body), {
    params: t.Object({
      id: t.String()
    }),
    body: Post.Update,
    response: Post.Entity,
    detail: {
      summary: 'Update post', 
    }
  })

  .delete('/:id', ({ params: { id }, set }) => {
      set.status = 204,
      controller.delete(id)
    }, {
      params: t.Object({
      id: t.String()
    })
  })


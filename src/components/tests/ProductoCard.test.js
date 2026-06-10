import { mount } from '@vue/test-utils'

import ProductoCard from '@/components/ProductoCard.vue'

describe('ProductoCard', () => {

  const producto = {

    id: 1,

    nombre: 'Magic Mouse',

    precio: 2999,

    stock: 5,

  }

  it('muestra el nombre del producto', () => {

    const wrapper = mount(
      ProductoCard,
      {
        props: { producto }
      }
    )

    expect(
      wrapper.text()
    ).toContain('Magic Mouse')

  })

  it('muestra el precio del producto', () => {

    const wrapper = mount(
      ProductoCard,
      {
        props: { producto }
      }
    )

    expect(
      wrapper.text()
    ).toContain('2999')

  })

  it('emite agregar-carrito al hacer click', async () => {

    const wrapper = mount(
      ProductoCard,
      {
        props: { producto }
      }
    )

    await wrapper
      .find('[data-test="btn-agregar"]')
      .trigger('click')

    expect(
      wrapper.emitted('agregar-carrito')
    ).toBeTruthy()

  })

})
import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

const LABEL = 'Earlier messages summarised · 8 Dec 2026'
const rules = (c: HTMLElement) => c.querySelectorAll('[data-part="rule"]')

test('a divider without a label is a horizontal separator with no text', () => {
  const { container } = render(<Divider />)
  const separator = screen.getByRole('separator')
  expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  expect(separator.textContent).toBe('')
  expect(rules(container)).toHaveLength(0)
})

test('a labelled divider shows its label between two hidden rules, and is no separator', () => {
  const { container } = render(<Divider>{LABEL}</Divider>)
  expect(screen.queryByRole('separator')).toBeNull()
  expect(screen.getByText(LABEL)).toBeInTheDocument()
  expect(rules(container)).toHaveLength(2)
  rules(container).forEach((rule) => expect(rule).toHaveAttribute('aria-hidden', 'true'))
})

test('a label may hold a control, which stays a button', () => {
  render(
    <Divider>
      <button type="button">{LABEL}</button>
    </Divider>,
  )
  expect(screen.getByRole('button', { name: LABEL })).toBeInTheDocument()
  expect(screen.queryByRole('separator')).toBeNull()
})

test('passes its attributes to the root and merges className last', () => {
  const { container } = render(<Divider id="cut" data-kind="summary" className="my-2" />)
  const root = container.firstElementChild
  expect(root).toHaveAttribute('id', 'cut')
  expect(root).toHaveAttribute('data-kind', 'summary')
  expect(root?.className).toMatch(/my-2$/)
})

test.each([
  ['null', null],
  ['false', false],
  ['true', true],
  ['an array of nulls', [null, null]],
])('%s counts as no label: the plain separator', (_name, value) => {
  const { container } = render(<Divider>{value}</Divider>)
  expect(screen.getByRole('separator')).toBeInTheDocument()
  expect(rules(container)).toHaveLength(0)
})

test.each([
  ['an empty string', ''],
  ['an empty fragment', <></>],
])('%s is still a label: two rules around nothing, no role', (_name, value) => {
  const { container } = render(<Divider>{value}</Divider>)
  expect(screen.queryByRole('separator')).toBeNull()
  expect(rules(container)).toHaveLength(2)
})

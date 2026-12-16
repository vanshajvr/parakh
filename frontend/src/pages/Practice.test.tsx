import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { renderPage } from '../test/render'
import { Practice } from './Practice'

afterEach(() => localStorage.clear())

async function startCrash({ tour = false } = {}) {
  if (!tour) localStorage.setItem('parakh.tour.v1', 'done')
  renderPage(<Practice />, '/practice')
  await userEvent.click(await screen.findByRole('radio', { name: /Survive the crash/ }))
  await userEvent.click(screen.getByRole('button', { name: /^Start · Survive the crash/ }))
}

describe('Practice', () => {
  it('lists the index fund first and the gold ETF second, each with its tag', async () => {
    await startCrash()
    const [fund, gold] = screen.getAllByRole('listitem')
    expect(fund.textContent).toMatch(/^NIFTYBEES\s*Index fund/)
    expect(gold.textContent).toMatch(/^GOLDBEES\s*Gold/)
  })

  it('buys the index fund at the next open and keeps the game on this device', async () => {
    await startCrash()
    expect(screen.getAllByText('₹1,00,000').length).toBeGreaterThan(0) // you and the index fund start level
    const fund = screen.getAllByRole('listitem').find((li) => li.textContent?.startsWith('NIFTYBEES'))!
    await userEvent.click(within(fund).getByRole('button', { name: 'Buy' }))
    const sheet = screen.getByRole('dialog', { name: 'Buy NIFTYBEES' })
    await userEvent.click(within(sheet).getByRole('button', { name: 'All cash' }))
    expect(within(sheet).getByText('Total charges')).toBeInTheDocument()
    await userEvent.click(within(sheet).getByRole('button', { name: 'Place order' }))
    // Nothing fills until time moves on.
    expect(screen.getByText('Fills at the next open')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '+1 week' }))
    expect(within(screen.getByRole('heading', { name: 'Your holdings' }).parentElement!).getByText('NIFTYBEES')).toBeInTheDocument()

    const saved = JSON.parse(localStorage.getItem('parakh.practice.v1')!)
    expect(saved.scenario).toBe('crash')
    expect(saved.game.orders).toHaveLength(1)
  })

  it('stops in the March 2020 fall and acts on the answer', async () => {
    await startCrash()
    const fund = screen.getAllByRole('listitem').find((li) => li.textContent?.startsWith('NIFTYBEES'))!
    await userEvent.click(within(fund).getByRole('button', { name: 'Buy' }))
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'All cash' }))
    await userEvent.click(screen.getByRole('button', { name: 'Place order' }))
    for (let i = 0; i < 4 && !screen.queryByRole('alertdialog'); i++) await userEvent.click(screen.getByRole('button', { name: '+1 month' }))
    const prompt = screen.getByRole('alertdialog')
    expect(within(prompt).getByRole('heading')).toHaveTextContent(/The NIFTY 50 just fell \d+\.\d% in two weeks/)
    // Time stands still until there's an answer.
    const date = screen.getByRole('progressbar').parentElement!.textContent
    await userEvent.click(screen.getByRole('button', { name: '+1 month' }))
    expect(screen.getByRole('progressbar').parentElement!.textContent).toBe(date)
    await userEvent.click(within(prompt).getByRole('button', { name: /Sell everything/ }))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(screen.getByText(/^Sell \d+ NIFTYBEES$/)).toBeInTheDocument()
  })

  it('ends with a report card that names what happened after each choice', async () => {
    await startCrash()
    for (let i = 0; i < 40 && !screen.queryByRole('heading', { name: 'Your report card' }); i++) {
      const prompt = screen.queryByRole('alertdialog')
      await userEvent.click(prompt ? within(prompt).getByRole('button', { name: /^Hold/ }) : screen.getByRole('button', { name: '+1 month' }))
    }
    expect(screen.getByRole('heading', { name: 'Your report card' })).toBeInTheDocument()
    // The finished game shows only the report: no trading controls or market below it.
    expect(screen.queryByRole('button', { name: 'Play' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Market' })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Your money .* against the same money left in the index fund/ })).toBeInTheDocument()
    // With everything left in cash, the index fund wins, and the report says what cash cost.
    expect(screen.getAllByText(/The index fund beat you by/).length).toBeGreaterThan(0)
    expect(screen.getByText(/sat in cash, earning nothing/)).toBeInTheDocument()
    expect(screen.getAllByText(/and you held\. Over the next month the index fund went (up|down)/).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: "Cash doesn't grow" })).toBeInTheDocument()
  })

  it('shows a first-time player how to play, then points at where to start', async () => {
    await startCrash({ tour: true })
    const tour = screen.getByRole('dialog', { name: 'This is your money' })
    for (const title of ['Buy from here', 'Then press Play', 'The game will stop you', 'See how you did']) {
      await userEvent.click(within(tour).getByRole('button', { name: 'Next' }))
      expect(within(screen.getByRole('dialog')).getByRole('heading')).toHaveTextContent(title)
    }
    await userEvent.click(screen.getByRole('button', { name: "Let's play" }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(localStorage.getItem('parakh.tour.v1')).toBe('done')
    expect(screen.getByText('Start here')).toBeInTheDocument()
    // It can be opened again at any time.
    await userEvent.click(screen.getByRole('button', { name: 'How to play' }))
    expect(screen.getByRole('dialog', { name: 'This is your money' })).toBeInTheDocument()
  })

  it('buys by a number of shares, and the amount box never keeps a stray zero', async () => {
    await startCrash()
    const fund = screen.getAllByRole('listitem').find((li) => li.textContent?.startsWith('NIFTYBEES'))!
    await userEvent.click(within(fund).getByRole('button', { name: 'Buy' }))
    const sheet = screen.getByRole('dialog', { name: 'Buy NIFTYBEES' })
    const amount = within(sheet).getByRole('textbox', { name: 'How much to spend' })
    await userEvent.clear(amount)
    await userEvent.type(amount, '01000')
    expect(amount).toHaveValue('1,000')
    await userEvent.click(within(sheet).getByRole('button', { name: 'Shares' }))
    const shares = within(sheet).getByRole('textbox', { name: 'How many shares to buy' })
    await userEvent.clear(shares)
    await userEvent.type(shares, '25')
    expect(within(sheet).getByText(/^About 25 shares at/)).toBeInTheDocument()
    await userEvent.click(within(sheet).getByRole('button', { name: 'Place order' }))
    expect(screen.getByText('Buy 25 NIFTYBEES')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '+1 week' }))
    expect(screen.getByText('25 shares')).toBeInTheDocument()
  })

  it('keeps the guide strip in place, so Play never moves under a click', async () => {
    await startCrash()
    expect(screen.getByText('Start with a buy')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Buy the index fund' }))
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Place order' }))
    // Same strip, new words: nothing above the Play button disappears.
    expect(screen.getByText('Now press Play')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '+1 week' }))
    expect(screen.getByText('Pause any time')).toBeInTheDocument()
  })

  it('labels prices as adjusted', async () => {
    await startCrash()
    expect(screen.getByText(/Adjusted prices/)).toBeInTheDocument()
  })
})


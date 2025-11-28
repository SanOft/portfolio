/** @format */

import { ArrowLeft, Download, Printer } from 'lucide-react'
import { Header } from '../../widgets/header'
import { Button } from '../../shared/ui'
import { ResumeContent } from '../../features/resume-content'
import resumePDF from '../../assets/documents/resume-2.pdf'
import { handleLinkClick } from '../../shared/lib/utils/navigate'

export function ResumePage() {
  const handlePrint = () => {
    // Open PDF in new window for printing
    const printWindow = window.open(resumePDF, '_blank')
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print()
      }
    } else {
      // Fallback: print current page
      window.print()
    }
  }

  return (
    <main className='min-h-screen bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-950 text-zinc-100 antialiased'>
      <div className='mx-auto max-w-6xl px-6 py-8'>
        <Header />
        <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
          <a
            href='/'
            onClick={handleLinkClick}
            className='inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200'
            aria-label='Go to Home page'
            title='Go to Home page'
          >
            <ArrowLeft className='h-4 w-4' /> Back
          </a>
          <div className='flex gap-3'>
            <Button
              onClick={handlePrint}
              variant='secondary'
              aria-label='Print Resume of Sanjar Juraev'
              title='Print Resume of Sanjar Juraev'
            >
              <Printer className='h-4 w-4' />
              Print
            </Button>
            <Button
              href={resumePDF}
              download='Sanjar-Juraev-Resume.pdf'
              aria-label='Download Resume of Sanjar Juraev'
              title='Download Resume of Sanjar Juraev'
            >
              <Download className='h-4 w-4' />
              Download PDF
            </Button>
          </div>
        </div>

        <div className='mt-8 rounded-2xl border border-zinc-800/70 bg-zinc-900/30 p-8 shadow-xl backdrop-blur'>
          <ResumeContent />
        </div>
      </div>
    </main>
  )
}

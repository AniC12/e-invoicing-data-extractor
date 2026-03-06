(function injectTopRightButton() {
  try {
    if (window.top !== window.self) return; // avoid iframes
    if (document.getElementById('__ext_top_right_btn')) return; // prevent duplicates

    const btn = document.createElement('button');
    btn.id = '__ext_top_right_btn';
    btn.textContent = 'Copy Data';
    btn.type = 'button';
    btn.style.cssText = [
      'position:fixed',
      'top:80px',
      'right:12px',
      'z-index:2147483647',
      'padding:8px 12px',
      'background:#0d6efd',
      'color:#fff',
      'border:none',
      'border-radius:6px',
      'font:13px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      'box-shadow:0 2px 8px rgba(0,0,0,0.2)',
      'cursor:pointer'
    ].join(';');

    btn.addEventListener('mouseenter', () => {
      btn.style.filter = 'brightness(1.05)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.filter = 'none';
    });
    btn.addEventListener('click', async () => {
      try {
        // Extract serial number
        const serialNumberElement = document.querySelector('.titleSerNo .text-right');
        if (!serialNumberElement) {
          btn.textContent = 'Serial not found';
          setTimeout(() => { btn.textContent = 'Copy Data'; }, 2000);
          return;
        }
        const serialNumber = serialNumberElement.textContent.trim();
        
        // Extract date - find the element containing "Դուրս գրման ամսաթիվ" and get the next data element
        const dateElements = Array.from(document.querySelectorAll('.titleWrap .d-flex'));
        let issueDate = '';
        for (const el of dateElements) {
          if (el.textContent.includes('Դուրս գրման ամսաթիվ')) {
            const dataElement = el.querySelector('data');
            if (dataElement) {
              issueDate = dataElement.textContent.trim();
              break;
            }
          }
        }
        
        if (!issueDate) {
          btn.textContent = 'Date not found';
          setTimeout(() => { btn.textContent = 'Copy Data'; }, 2000);
          return;
        }
        
        // Format date from DD.MM.YYYY to DD/MM/YYYY (strip any time component)
        const formatDate = (dateStr) => {
          // Remove any time component (e.g., "25.02.2026 14:30" -> "25.02.2026")
          const dateOnly = dateStr.split(' ')[0].trim();
          const parts = dateOnly.split('.');
          if (parts.length === 3) {
            const day = parts[0].padStart(2, '0');
            const month = parts[1].padStart(2, '0');
            const year = parts[2];
            return `${day}/${month}/${year}`;
          }
          return dateOnly;
        };
        
        const formattedDate = formatDate(issueDate);
        
        // Extract company name (optional - will be blank if not found)
        let companyName = '';
        const companyInput = document.querySelector('input[id="/accDocGoods/State/buyerName"]');
        if (companyInput) {
          companyName = companyInput.value.trim();
        }
        
        // Extract total amount (optional - will be blank if not found)
        let totalAmount = '';
        const totalInput = document.querySelector('input[id="/accDocGoods/State/totalValue"]');
        if (totalInput) {
          totalAmount = totalInput.value.trim();
        }
        
        // Extract delivery date (optional - will be blank if not found)
        let deliveryDate = '';
        const deliveryInput = document.querySelector('input[id="/accDocGoods/State/deliveredAt"]');
        if (deliveryInput) {
          const rawDate = deliveryInput.value.trim();
          if (rawDate) {
            deliveryDate = formatDate(rawDate);
          }
        }
        
        // Extract buyer additional info (person name) (optional - will be blank if not found)
        let buyerInfo = '';
        const buyerInfoTextarea = document.querySelector('textarea[id="/accDocGoods/State/buyerAdditionalInfo"]');
        if (buyerInfoTextarea) {
          const fullText = buyerInfoTextarea.value.trim();
          // Extract just the first two words (first name and last name)
          const beforeComma = fullText.split(',')[0].trim();
          const words = beforeComma.split(/\s+/);
          if (words.length >= 2) {
            buyerInfo = `${words[0]} ${words[1]}`;
          } else if (words.length === 1) {
            buyerInfo = words[0];
          }
        }
        
        // Create tab-separated values for Excel with specific column layout
        // A: issue date, B: serial, C: company, D: total, E: 0 (centered), F-J: blank, K: buyer name, L: blank, M: delivery date
        const clipboardData = `${formattedDate}\t${serialNumber}\t${companyName}\t${totalAmount}\t0\t\t\t\t\t\t${buyerInfo}\t\t${deliveryDate}`;
        await navigator.clipboard.writeText(clipboardData);
        
        // Show success feedback
        btn.textContent = 'Copied!';
        btn.style.background = '#28a745';
        
        // Create toast notification
        const toast = document.createElement('div');
        toast.innerHTML = `Copied:<br>${formattedDate} | ${serialNumber}<br>${companyName} | ${totalAmount}<br>${deliveryDate} | ${buyerInfo}`;
        toast.style.cssText = [
          'position:fixed',
          'top:60px',
          'right:12px',
          'z-index:2147483647',
          'padding:12px 16px',
          'background:#28a745',
          'color:#fff',
          'border-radius:6px',
          'font:13px system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
          'box-shadow:0 2px 8px rgba(0,0,0,0.3)',
          'animation:slideIn 0.3s ease-out'
        ].join(';');
        document.documentElement.appendChild(toast);
        
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transition = 'opacity 0.3s';
          setTimeout(() => toast.remove(), 300);
        }, 2500);
        
        setTimeout(() => {
          btn.textContent = 'Copy Data';
          btn.style.background = '#0d6efd';
        }, 1500);
      } catch (err) {
        console.error('Extension error:', err);
        btn.textContent = `Error: ${err.message}`;
        setTimeout(() => { btn.textContent = 'Copy Data'; }, 3000);
      }
    });

    document.documentElement.appendChild(btn);
  } catch (e) {
    // Swallow errors silently to avoid breaking pages
  }
})();

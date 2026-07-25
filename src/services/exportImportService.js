/**
 * Utilities for CSV, JSON, and vCard Import/Export
 */

export const exportToCSV = (contacts, filename = 'contacts_export.csv') => {
  if (!contacts || contacts.length === 0) return;

  const headers = ['First Name', 'Last Name', 'Email', 'Phone', 'Work Phone', 'Company', 'Job Title', 'Category', 'Is Favorite', 'Address', 'Birthday', 'Notes', 'Tags'];
  
  const rows = contacts.map(c => [
    `"${(c.firstName || '').replace(/"/g, '""')}"`,
    `"${(c.lastName || '').replace(/"/g, '""')}"`,
    `"${(c.email || '').replace(/"/g, '""')}"`,
    `"${(c.phone || '').replace(/"/g, '""')}"`,
    `"${(c.workPhone || '').replace(/"/g, '""')}"`,
    `"${(c.company || '').replace(/"/g, '""')}"`,
    `"${(c.jobTitle || '').replace(/"/g, '""')}"`,
    `"${(c.category || '').replace(/"/g, '""')}"`,
    c.isFavorite ? 'TRUE' : 'FALSE',
    `"${(c.address || '').replace(/"/g, '""')}"`,
    `"${(c.birthday || '').replace(/"/g, '""')}"`,
    `"${(c.notes || '').replace(/"/g, '""')}"`,
    `"${(c.tags || []).join(';')}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (contacts, filename = 'contacts_export.json') => {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(contacts, null, 2));
  const link = document.createElement('a');
  link.setAttribute('href', dataStr);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateVCard = (contact) => {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${contact.lastName || ''};${contact.firstName || ''};;;`,
    `FN:${contact.firstName || ''} ${contact.lastName || ''}`.trim(),
    contact.company ? `ORG:${contact.company}` : '',
    contact.jobTitle ? `TITLE:${contact.jobTitle}` : '',
    contact.email ? `EMAIL;TYPE=INTERNET,WORK:${contact.email}` : '',
    contact.phone ? `TEL;TYPE=CELL:${contact.phone}` : '',
    contact.workPhone ? `TEL;TYPE=WORK:${contact.workPhone}` : '',
    contact.address ? `ADR;TYPE=WORK:;;${contact.address};;;;` : '',
    contact.notes ? `NOTE:${contact.notes.replace(/\n/g, '\\n')}` : '',
    'END:VCARD'
  ].filter(Boolean).join('\n');
};

export const exportTovCard = (contact) => {
  const vcardStr = generateVCard(contact);
  const blob = new Blob([vcardStr], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const filename = `${contact.firstName || 'contact'}_${contact.lastName || ''}.vcf`;
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const parseCSVText = (csvText) => {
  const lines = csvText.split(/\r\n|\n/).filter(line => line.trim() !== '');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.replace(/^"(.*)"$/, '$1').trim().toLowerCase());
  
  const parsedContacts = [];
  for (let i = 1; i < lines.length; i++) {
    // Regex for handling comma inside quotes
    const row = lines[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
    const cleanRow = row.map(val => val.replace(/^"(.*)"$/, '$1').replace(/""/g, '"').trim());

    if (cleanRow.length === 0) continue;

    const contact = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      category: 'cat_work',
      notes: ''
    };

    headers.forEach((h, idx) => {
      const val = cleanRow[idx] || '';
      if (h.includes('first')) contact.firstName = val;
      else if (h.includes('last')) contact.lastName = val;
      else if (h.includes('name') && !contact.firstName) {
        const parts = val.split(' ');
        contact.firstName = parts[0] || '';
        contact.lastName = parts.slice(1).join(' ') || '';
      }
      else if (h.includes('email')) contact.email = val;
      else if (h.includes('phone') || h.includes('mobile') || h.includes('cell')) contact.phone = val;
      else if (h.includes('company') || h.includes('organization')) contact.company = val;
      else if (h.includes('title') || h.includes('job') || h.includes('position')) contact.jobTitle = val;
      else if (h.includes('note')) contact.notes = val;
    });

    if (contact.firstName || contact.email || contact.phone) {
      parsedContacts.push(contact);
    }
  }

  return parsedContacts;
};

export const downloadSampleCSV = () => {
  const sample = [
    'First Name,Last Name,Email,Phone,Work Phone,Company,Job Title,Category,Is Favorite,Address,Notes,Tags',
    'John,Doe,john.doe@example.com,+1 (555) 123-4567,+1 (555) 987-6543,Acme Corp,Operations Manager,cat_work,TRUE,"123 Main St, New York, NY","Key client contact","Client;VIP"',
    'Emily,Watson,emily.w@designstudio.com,+1 (555) 321-9988,,Design Studio,Art Director,cat_work,FALSE,"45 Creative Ave, Austin, TX","Met at tech summit","Design"'
  ].join('\n');

  const encodedUri = encodeURI('data:text/csv;charset=utf-8,' + sample);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', 'sample_contacts_template.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

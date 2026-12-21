export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ message: 'Не налаштовані ключі Telegram на сервері.' });
  }

  try {
    const payload = req.body;

    // Серверна перевірка антиспаму (honeypot)
    if (payload?.honeypot && String(payload.honeypot).trim().length > 0) {
      return res.status(400).json({ message: 'Запит відхилено перевіркою безпеки.' });
    }

    if (
      !payload?.customerName ||
      !payload?.phone ||
      !Array.isArray(payload?.items) ||
      payload.items.length === 0
    ) {
      return res.status(400).json({ message: 'Некоректні дані замовлення.' });
    }

    const orderId = `MS-${Date.now().toString().slice(-6)}`;
    const createdAt = new Date().toLocaleString('uk-UA', {
      timeZone: 'Europe/Kyiv',
    });

    // Формуємо список замовлених товарів по пунктах
    const itemsList = payload.items
      .map((i: any) => {
        const lineTotal = i.quantity * i.unitPriceUah;
        return `• ${i.productName} (${i.volumeLabel}) — ${i.quantity} шт. (${lineTotal} грн)`;
      })
      .join('\n');

    // TODO: Наступним кроком тут додамо запис замовлення в Airtable

    // Текст пуш-сповіщення в сімейний чат Telegram
    const commentText = payload.comment?.trim()
      ? `\n💬 Коментар: ${payload.comment.trim()}`
      : '';

    const text = [
      `🔔 Нове замовлення #${orderId}`,
      `👤 Клієнт: ${payload.customerName}`,
      ``,
      `📦 Товари:`,
      itemsList,
      ``,
      `💰 Сума: ${payload.totalPriceUah} грн${commentText}`,
    ].join('\n');

    const tgResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    if (!tgResponse.ok) {
      const errText = await tgResponse.text();
      console.error('Telegram API error:', errText);
      return res.status(502).json({ message: 'Не вдалося надіслати сповіщення в Telegram.' });
    }

    // Повертаємо об'єкт у форматі CreatedOrderResult, який очікує orderService.ts
    return res.status(200).json({
      id: orderId,
      createdAt,
      customerName: payload.customerName,
      phone: payload.phone,
      deliveryMethod: payload.deliveryMethod,
      deliveryDetails: payload.deliveryDetails,
      comment: payload.comment || '',
      paymentChoice: payload.paymentChoice,
      totalPriceUah: payload.totalPriceUah,
      mode: 'live_api',
      items: payload.items.map((i: any) => ({
        productName: i.productName,
        volumeLabel: i.volumeLabel,
        quantity: i.quantity,
        unitPriceUah: i.unitPriceUah,
      })),
    });
  } catch (error) {
    console.error('Order API error:', error);
    return res.status(500).json({ message: 'Внутрішня помилка сервера.' });
  }
}
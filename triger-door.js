exports.handler = async (event, context) => {
  // Solo permitir peticiones POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Método no permitido' })
    };
  }

  // Validar que venga un PIN (seguridad básica)
  const body = JSON.parse(event.body);
  if (!body.pin || body.pin.length !== 6) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'PIN inválido' })
    };
  }

  try {
    // Llamar al webhook de IFTTT (el link está oculto en el servidor)
    const IFTTT_WEBHOOK = 'https://maker.ifttt.com/trigger/PUERTASERENITY/with/key/cJRPrJn2DUFeSo68ZVXK1rajHDSEePjnjydBKYgw03y';
    
    const response = await fetch(IFTTT_WEBHOOK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({ 
        success: true, 
        message: 'Puerta activada' 
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        success: false, 
        error: 'Error al activar la puerta' 
      })
    };
  }
};
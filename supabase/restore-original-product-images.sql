-- Restore the original supplier product-photo URLs from catalogue-seed.sql.
-- External image links may still fail if the supplier blocks hotlinking or removes an image.
update public.products as p
set image_path = v.image_url
from (values
  ('esp32', 'https://www.berrybase.de/media/35/42/0c/1729432870/ESP32NodeMCUDevelopmentBoard-207302.webp?ts=1750832171'),
  ('uno', 'https://abra-electronics.com/images/detailed/77/Arduino_Uno__62767.jpg'),
  ('nano', 'https://www.berrybase.de/media/35/42/0c/1729432870/ESP32NodeMCUDevelopmentBoard-207302.webp?ts=1750832171'),
  ('pico', 'https://probots.co.in/pub/media/catalog/product/cache/d8ddd0f9b0cd008b57085cd218b48832/r/a/raspberry_pi_pico_microcontroller_development_board_1_.jpg'),
  ('hc', 'https://rapidroboticsaustralia.com/cdn/shop/files/HC-SR04Module_3083482b-663a-4f32-b909-4c2e60898439.jpg?v=1726877831'),
  ('pir', 'https://thepihut.com/cdn/shop/products/pir-motion-sensor-module-the-pi-hut-100283-32567658643651_1000x.jpg?v=1646290270'),
  ('dht', 'https://thepihut.com/cdn/shop/products/dht11-temperature-humidity-sensor-waveshare-wav-9535-15620078174270_800x.jpg?v=1646589614'),
  ('rfid', 'https://electroboat.in/uploads/media/2024/original.jpg'),
  ('driver', 'https://cdn.awsli.com.br/800x800/573/573703/produto/31730124/cc55034b90.jpg'),
  ('servo', 'https://unitronic-online.com/web/image/product.product/11151/image_1024/%5BSG90%5D%20Servomotor%20SG90%20180%20Grados%201.3kg?unique=2350359'),
  ('relay', 'https://cdn.awsli.com.br/800x800/573/573703/produto/31730124/cc55034b90.jpg'),
  ('bread', 'https://m.media-amazon.com/images/I/71zKYb6M4KL._SL1000_.jpg'),
  ('rc-chassis', 'https://i.ebayimg.com/images/g/WaMAAeSwDDZpXfkL/s-l960.jpg'),
  ('dc-motor', 'https://i.bosity.com/combo_product_img/278/19392454/image.jpg'),
  ('battery-holder', 'https://static.rapidonline.com/catalogueimages/product/18/25/s18-2591p01wc.jpg'),
  ('rc-radio', 'https://m.media-amazon.com/images/I/61cZ7fY0KXL._AC_SL1200_.jpg'),
  ('rc-receiver', 'https://m.media-amazon.com/images/I/61cZ7fY0KXL._AC_SL1200_.jpg'),
  ('brushed-esc', 'https://m.media-amazon.com/images/I/61y8fRk8xGL._AC_SL1200_.jpg'),
  ('rc-motor', 'https://m.media-amazon.com/images/I/61fVJ8f7QJL._AC_SL1200_.jpg'),
  ('rc-battery', 'https://m.media-amazon.com/images/I/71zKYb6M4KL._SL1000_.jpg'),
  ('balance-charger', 'https://m.media-amazon.com/images/I/61y8fRk8xGL._AC_SL1200_.jpg'),
  ('rc-wheel', 'https://i.ebayimg.com/images/g/WaMAAeSwDDZpXfkL/s-l960.jpg'),
  ('rc-upgrade', 'https://i.ebayimg.com/images/g/WaMAAeSwDDZpXfkL/s-l960.jpg')
) as v(sku, image_url)
where p.sku = v.sku;

select sku, title, image_path from public.products order by title;

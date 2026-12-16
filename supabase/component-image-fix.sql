-- PakSpark component image correction.
-- Clear the previous shared/incorrect image links first, then assign only verified
-- product-specific reference images. Unmatched products intentionally remain blank
-- rather than showing a misleading component photo. Images are resized CDN variants
-- where supported. Replace with your own supplier images if licensing requires it.

update public.products
set image_path = null
where sku in ('mega2560', 'nodemcu8266', 'stm32-bluepill', 'attiny85', 'dht22', 'ir-obstacle', 'mpu6050', 'mq2', 'soil-moisture', 'bmp280', 'l293d', 'a4988', '28byj48-kit', 'ne555', 'lm358', 'lm386', '7805', '7812', 'atmega328p', 'bc547', 'irfz44n', 'lcd1602', 'oled096', 'tft24', 'hc05', 'nrf24l01', 'sim800l', 'neo6m', 'max485', 'lm2596', 'xl6009', 'tp4056', 'bms2s', 'bms3s', 'relay1ch', 'resistor-kit', 'capacitor-kit', 'led-kit', 'diode-kit', 'pot10k', 'pushbutton-kit', 'breadboard830', 'jumper-40', 'perfboard', '18650-holder');

update public.products set image_path='https://rees52.com/cdn/shop/files/Official_Arduino_Mega_2560_Rev3_Development_Board.jpg?v=1751541237' where sku='mega2560';
update public.products set image_path='https://probots.co.in/pub/media/catalog/product/cache/d8ddd0f9b0cd008b57085cd218b48832/n/o/nodemcuesp8266_lrg.jpg' where sku='nodemcu8266';
update public.products set image_path='https://www.electronics-lab.com/wp-content/uploads/2020/06/dev_board.jpg' where sku='stm32-bluepill';
update public.products set image_path='https://mvelectronica.s3.us-east-2.amazonaws.com/productos/ATT85U/6144d59a75758.webp' where sku='attiny85';

update public.products set image_path='https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg' where sku='dht22';
update public.products set image_path='https://i5.walmartimages.com/seo/Obstacle-avoidance-IR-Infrared-Sensor-Module-for-Arduino-UNO-Smart-Car-Robot_070a7b34-0f86-4307-bddb-ef97323f1d4b_1.bc15b0759e26a2e0075f55f55080e618.jpeg' where sku='ir-obstacle';
update public.products set image_path='https://i-blog.csdnimg.cn/blog_migrate/5989d8ccb28f4c0039b3a8037cba3327.png' where sku='mpu6050';
update public.products set image_path='https://makershop.ie/image/cache/catalog/p/00095/000-1100x1100.png' where sku='mq2';
update public.products set image_path='https://bizweb.dktcdn.net/100/408/906/products/sp0354-4.jpg?v=1632734240517' where sku='soil-moisture';
update public.products set image_path='https://www.dhm-online.com/4840262/adafruit-bmp280-i2c-or-spi-barometric-pressure-altitude-sensor.jpg' where sku='bmp280';

update public.products set image_path='https://digilog.pk/cdn/shop/files/l293d-ic-dual-h-bridge-motor-driver-1.jpg?v=1786800932&width=500' where sku='l293d';
update public.products set image_path='https://makerbazar.in/cdn/shop/products/Untitled-2_ffcce2ab-1977-4063-9470-6daf255d7e93_1024x.jpg?v=1586121198' where sku='a4988';
update public.products set image_path='https://down-tw.img.susercontent.com/file/sg-11134201-7rbl4-lorvaj2p395436' where sku='28byj48-kit';

update public.products set image_path='https://www.saravati.com.br/media/catalog/product/cache/ff61517d26ace703648229d56c081b52/9/a/9ac4ef0dc8.jpg' where sku='ne555';
update public.products set image_path='https://hackmakemod.com/cdn/shop/files/IMG_6488.png?v=1710694427' where sku='lm358';
update public.products set image_path='https://cdn.dotpe.in/longtail/store-items/6991935/URJzL8ru.jpeg' where sku='lm386';
update public.products set image_path='https://i0.wp.com/elecsynergy.com/wp-content/uploads/2024/08/7805-voltage-regulator.jpg?fit=1000%2C1000&ssl=1' where sku='7805';
update public.products set image_path='https://www.henri.de/media/8f/b8/9b/1720028649/stabi-ic-7812-serie.jpg?ts=1724952767' where sku='7812';
update public.products set image_path='https://conmicrocontroladores.com/wp-content/uploads/2019/04/microcontroladores-atmel-cat.jpg' where sku='atmega328p';
update public.products set image_path='https://down-br.img.susercontent.com/file/br-11134207-7r98o-ls59pmwflq2j42' where sku='bc547';
update public.products set image_path='https://elektroweb.pl/7440-large_default/tranzystor-irfz44n-n-mosfet-55v-49a-94w-to220.jpg' where sku='irfz44n';

update public.products set image_path='https://www.saefdisplay.com/photo/pd41945566-16x2_1602_character_lcd_display_blue_8bit_mpu_parallel_5v_small_alphanumeric.jpg' where sku='lcd1602';
update public.products set image_path='https://witcdn.robolinkmarket.com/096-i2c-oled-128x64-4pin-blue-black-robolink-market-9352-90-B.webp' where sku='oled096';

update public.products set image_path='https://www.ic-components.com/upfile/images/1f/20260523213133978.jpg' where sku='hc05';
update public.products set image_path='https://images.tcdn.com.br/img/img_prod/751846/modulo_wireless_2_4ghz_nrf24l01_com_antena_2209_1_71bb548420a899b19b1ceb61c99fc8eb.jpg' where sku='nrf24l01';
update public.products set image_path='https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg' where sku='sim800l';
update public.products set image_path='https://img.tipa.eu/fotocache/productGallery/images/orig/09830236.jpg' where sku='neo6m';
update public.products set image_path='https://www.devobox.com/4964-large_default/max485-ttl-to-rs-485-module.jpg' where sku='max485';

update public.products set image_path='https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a' where sku='lm2596';
update public.products set image_path='https://sl-dev-s3.s3.amazonaws.com/product/dd9d41d520b769b8ddf39ad3343a70a9-061fd9cc-5590-44f3-a28f-3ec2a7eb9d52.webp' where sku='xl6009';
update public.products set image_path='https://www.ziotester.it/media/catalog/product/cache/e36a85590f58833e2551729b5233ac4f/_/0/_0017_ele-tp4056m1cro-01.png' where sku='tp4056';
update public.products set image_path='https://www.hestore.eu/images/comp/full/WC0tMTJTRDBIXzI.jpg' where sku='bms2s';
update public.products set image_path='https://velascostore.com/40298-thickbox_default/modulo-relay-1-canal-5v-10amp-cla.jpg' where sku='relay1ch';

update public.products set image_path='https://p16-oec-general-useast5.ttcdn-us.com/tos-useast5-i-omjb5zjo8w-tx/451d7ba6b5e64eda9607b75cb4e2a702~tplv-fhlh96nyum-crop-webp%3A1500%3A1500.webp?dr=12190&from=2378011839&idc=useast5&ps=933b5bde&shcp=e1be8f53&shp=8dbd94bf&t=555f072d' where sku='resistor-kit';
update public.products set image_path='https://90a1c75758623581b3f8-5c119c3de181c9857fcb2784776b17ef.ssl.cf2.rackcdn.com/632685_221754_02_front_zoom.jpg' where sku='capacitor-kit';
update public.products set image_path='https://i5.walmartimages.com/seo/500pcs-5mm-LED-Light-Red-Yellow-Blue-Green-White-Assortment-Diodes-Kit_19a2b412-5804-486a-bf32-a1d290242998.6a0de2c0edff93c4abf7872b9f2d823f.jpeg' where sku='led-kit';

update public.products set image_path='https://sl-dev-s3.s3.amazonaws.com/product/c25ef7477567960f3bcc6c157197521d-1744868378735.webp' where sku='breadboard830';
update public.products set image_path='https://i.ebayimg.com/images/g/HiQAAOSwwD1d-JU4/s-l1600.jpg' where sku='jumper-40';
update public.products set image_path='https://core-electronics.com.au/media/catalog/product/cache/d5cf359726a1656c2b36f3682d3bbc67/4/7/4786-05.jpg' where sku='perfboard';
update public.products set image_path='https://img.drz.lazcdn.com/static/pk/p/a16431b1a45fefd642869dd54bf95897.jpg_720x720q80.jpg' where sku='18650-holder';

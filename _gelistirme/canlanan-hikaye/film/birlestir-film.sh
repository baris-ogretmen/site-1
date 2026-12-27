cd /home/user/w; ls seg/*.mp4 | sort | sed "s/^seg/file 'seg/;s/$/'/" > liste.txt; [ $(wc -l < liste.txt) = 48 ] || exit 1
V="-preset medium -g 50 -profile:v high -pix_fmt yuv420p -movflags +faststart -shortest"
ffmpeg -y -loglevel error -f concat -safe 0 -i liste.txt -i ses.wav -map 0:v -map 1:a -vf "hqdn3d=2:1.5:3:3,scale=1280:720:flags=lanczos" -c:v libx264 -crf 24 -maxrate 740k -bufsize 2400k -level 4.0 $V -c:a aac -b:a 112k /tmp/site.mp4 </dev/null &
ffmpeg -y -loglevel error -f concat -safe 0 -i liste.txt -i ses.wav -map 0:v -map 1:a -vf "hqdn3d=1:1:2:2" -c:v libx264 -crf 21 -maxrate 2600k -bufsize 6000k $V -c:a aac -b:a 160k /tmp/whatsapp.mp4 </dev/null & wait; touch /tmp/film_bitti

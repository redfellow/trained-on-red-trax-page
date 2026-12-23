# Trained on Red Trax

The album page by Red Trax: the songs, their lyrics in time with the music, and a painted scene for each one.

## Hosting

The page is the `site` folder. It is all ready-made files: nothing to install or build, and no database.

1. Get it:

   ```
   git clone https://github.com/redfellow/trained-on-red-trax-page.git
   ```

2. Point any web server at the `site` folder.

To update later, run `git pull`.

With nginx, this is enough inside a `server` block that already has a certificate:

```
root /path/to/trained-on-red-trax-page/site;
add_header Cache-Control "no-cache";
```

The second line makes listeners get updates right away. The page takes about 260 MB, almost all of it music.

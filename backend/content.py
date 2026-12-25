"""Sample gallery content. Replace with the studio's real catalogue when available."""

_IMG = "https://images.unsplash.com/photo-{}?q=85&w=1200&auto=format&fit=crop"
HERO = _IMG.format("1531132076534-0120b6aa12cd")
CANVAS = _IMG.format("1643756511497-b3e4701ea792")
LANDSCAPE = _IMG.format("1742294009985-a688e521f881")
TRADITIONAL = _IMG.format("1704123298887-1bccecc2d44d")
POTTERY = _IMG.format("1783033870222-25fcc2008cb1")

PAINTINGS = [
    {
        "id": 1, "title": "Monsoon Memory", "artist": "Aarav Mehta", "artist_id": "aarav-mehta",
        "category": "Abstract Art", "price": 28500, "size": "36 × 48 in", "medium": "Acrylic on canvas",
        "year": 2025, "status": "available", "image": HERO,
        "description": "A slow, textural study of the desert after rain — all rust, shadow and quiet blue.",
        "story": "Painted over three weeks of the monsoon, the surface was built in thin layers, scraped back and worked again until the canvas held the damp, mineral feeling of wet earth.",
    },
    {
        "id": 2, "title": "Ochre Silence", "artist": "Mira Rathore", "artist_id": "mira-rathore",
        "category": "Modern Art", "price": 42000, "size": "30 × 40 in", "medium": "Mixed media",
        "year": 2025, "status": "available", "image": CANVAS,
        "description": "Layered pigments and hand-torn paper hold a warm, meditative horizon.",
        "story": "Mira tears each sheet of handmade paper by hand, so no edge is repeated. The ochre comes from a mineral pigment she grinds herself in her Jaipur studio.",
    },
    {
        "id": 3, "title": "Lake at Dusk", "artist": "Devika Singh", "artist_id": "devika-singh",
        "category": "Landscape", "price": 33500, "size": "24 × 36 in", "medium": "Oil on linen",
        "year": 2024, "status": "available", "image": LANDSCAPE,
        "description": "Udaipur seen through a softened veil of dusk, built in translucent washes.",
        "story": "Started outdoors on the lake's edge and finished in the studio, this piece keeps the loose, quick marks of a painting made while the light was still changing.",
    },
    {
        "id": 4, "title": "The Blue Courtyard", "artist": "Leela Joshi", "artist_id": "leela-joshi",
        "category": "Traditional Art", "price": 56000, "size": "28 × 42 in", "medium": "Natural pigments",
        "year": 2024, "status": "available", "image": TRADITIONAL,
        "description": "A contemporary ode to the painted havelis and blue courtyards of Rajasthan.",
        "story": "Leela works with indigo and lime-based pigments in the manner of old haveli wall painting, then simplifies the architecture into planes of colour.",
    },
    {
        "id": 5, "title": "Earth Vessel I", "artist": "Studio Collection", "artist_id": None,
        "category": "Handmade Art", "price": 18000, "size": "18 × 24 in", "medium": "Terracotta & pigment",
        "year": 2025, "status": "available", "image": POTTERY,
        "description": "An elemental composition where clay, hand and pigment meet.",
        "story": "Part of an ongoing studio series exploring terracotta as a painting surface — raw, warm and slightly imperfect by design.",
    },
]

ARTISTS = [
    {
        "id": "mira-rathore", "name": "Mira Rathore", "place": "Jaipur", "style": "Layered worlds", "image": CANVAS,
        "bio": "Mira builds quiet, tactile landscapes from torn paper, mineral pigment and found fragments.",
        "long_bio": "Trained as a textile designer, Mira came to painting through cloth. Her mixed-media works are assembled slowly, layer over layer, and often take months to resolve.",
    },
    {
        "id": "devika-singh", "name": "Devika Singh", "place": "Udaipur", "style": "Quiet horizons", "image": LANDSCAPE,
        "bio": "A plein-air painter drawn to the changing light of the Aravalli hills and the lake at dusk.",
        "long_bio": "Devika paints outdoors whenever she can, returning to the same few views across seasons. Her oils are thin and luminous, closer to watercolour in feeling.",
    },
    {
        "id": "leela-joshi", "name": "Leela Joshi", "place": "Jodhpur", "style": "Natural pigments", "image": TRADITIONAL,
        "bio": "Leela’s contemporary practice carries the visual language of Rajasthan into modern spaces.",
        "long_bio": "Leela prepares her own colours from indigo, ochre and lime. She also leads the studio's natural-pigment workshops.",
    },
    {
        "id": "aarav-mehta", "name": "Aarav Mehta", "place": "Ahmedabad", "style": "Textural abstraction", "image": HERO,
        "bio": "Aarav’s abstractions hold the memory of weather — rain, dust and heat pressed into surface.",
        "long_bio": "Working with palette knives and rags rather than brushes, Aarav builds and erases his surfaces until only the essential marks remain.",
    },
]

EVENTS = [
    {
        "id": "painting-with-earth", "title": "Painting with Earth", "type": "Workshop", "date": "2027-01-17",
        "time": "3:00 PM – 6:00 PM", "venue": "Rachivyora, Udaipur", "seats": "12 places", "image": POTTERY,
        "summary": "A slow afternoon of natural pigments with Leela Joshi.",
        "description": "Explore the warm language of natural pigments with Leela Joshi. You will mix your own colours and take home a small study on handmade paper. No experience needed; all materials are provided.",
    },
    {
        "id": "monsoon-material", "title": "Monsoon / Material", "type": "Open studio", "date": "2027-02-06",
        "time": "5:00 PM – 8:00 PM", "venue": "Rachivyora, Udaipur", "seats": "Open to all", "image": HERO,
        "summary": "Meet the artists, touch the textures, stay for chai.",
        "description": "An informal evening in the studio. See works in progress, talk to the artists about their process and stay on for chai.",
    },
    {
        "id": "the-soft-edge", "title": "The Soft Edge", "type": "Exhibition", "date": "2027-03-13",
        "time": "11:00 AM – 7:00 PM", "venue": "Rachivyora, Udaipur", "seats": "Open to all", "image": LANDSCAPE,
        "summary": "New works from independent voices.",
        "description": "A group exhibition of new paintings from the studio's artists, brought together around softness — of light, of edges, of colour.",
    },
]

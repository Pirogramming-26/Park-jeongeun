from django.shortcuts import render, get_object_or_404
from .models import Director, Review


def review_list(request):
    sort = request.GET.get('sort', 'title')
    genre = request.GET.get('genre', '')

    reviews = Review.objects.all()

    if genre:
        reviews = reviews.filter(genre=genre)

    if sort == 'rating':
        reviews = reviews.order_by('-rating')  # 높은 별점부터
    elif sort == 'running_time':
        reviews = reviews.order_by('running_time')  # 짧은 영화부터
    else:
        reviews = reviews.order_by('title')

    context = {
        'reviews': reviews,
        'genres': Review.GENRE_CHOICES,
        'sort': sort,
        'genre': genre,
    }
    return render(request, 'reviews/review_list.html', context)


def review_detail(request, pk):
    review = get_object_or_404(Review, pk=pk)
    return render(request, 'reviews/review_detail.html', {'review': review})


def director_detail(request, pk):
    director = get_object_or_404(Director, pk=pk)
    return render(request, 'reviews/director_detail.html', {'director': director})
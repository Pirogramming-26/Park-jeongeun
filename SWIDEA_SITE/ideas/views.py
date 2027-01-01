from django.shortcuts import render


def idea_list(request):
    return render(request, 'ideas/idea_list.html')